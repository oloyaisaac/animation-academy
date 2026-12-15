import { advancedDayLesson, advancedDays } from "./advanced-days";
import {
  brainItemKey,
  brainSchedule,
  defaultBrainPreferences,
  validateBrainScheduling,
  type BrainAgeBand,
  type BrainPreferences,
  type BrainRepetition,
} from "./brain-scheduling";
import type { Lesson } from "./curriculum";
import type { DailyLearning } from "./daily-learning";
import type { LearningSystem } from "./learning-system";
export const brainModes = [
  "Quick",
  "Daily Memory",
  "Weekly",
  "Mixed",
  "Weak Areas",
  "Vocabulary",
  "Practical Thinking",
] as const;
export type BrainMode = (typeof brainModes)[number];
export type BrainQuestion = {
  id: string;
  lessonId: string;
  studyId?: string;
  kind: string;
  prompt: string;
  model: string;
  response: string;
  rating: number | null;
  itemKey?: string;
  ageBand?: BrainAgeBand;
  difficulty?: number;
  selectionReason?: "due-retry" | "due-review" | "new" | "early-practice";
};
export type BrainSession = {
  id: string;
  mode: BrainMode;
  created: string;
  questions: BrainQuestion[];
};
export type BrainState = {
  version: 1;
  sessions: BrainSession[];
  preferences?: BrainPreferences;
  repetitions?: BrainRepetition[];
};
export function buildBrainSession(
  mode: BrainMode,
  lessons: Lesson[],
  history: {
    completed: string[];
    dailyLearning?: DailyLearning;
    learningSystem?: LearningSystem;
    brain?: BrainState;
    learner?: string;
  },
  now = new Date(),
): BrainSession | undefined {
  const work = history.learningSystem;
  const prior = history.brain?.sessions ?? [];
  const preferences =
    history.brain?.preferences ?? defaultBrainPreferences(history.learner);
  const schedule = brainSchedule(history.brain);
  const eligible = new Set([
    ...history.completed,
    ...(history.dailyLearning?.attempts
      .filter((a) => !a.studyId)
      .map((a) => a.lessonId) ?? []),
    ...(work?.submissions
      .filter((s) => !s.target.startsWith("study:"))
      .map((s) => s.lessonId) ?? []),
  ]);
  const weakLessons = new Set([
    ...(work?.mistakes.map((m) => m.lessonId) ?? []),
    ...(work?.submissions
      .filter((s) =>
        work.reviews
          .filter((r) => r.submissionId === s.id)
          .at(-1)
          ?.ratings.some((n) => n < 2),
      )
      .map((s) => s.lessonId) ?? []),
  ]);
  const legacyWeak = new Set(
    prior.flatMap((s) =>
      s.questions.filter((q) => q.rating === 0 && !q.itemKey).map(brainItemKey),
    ),
  );
  const recent = new Set(
    [...(history.dailyLearning?.attempts ?? []), ...(work?.submissions ?? [])]
      .filter(
        (a) =>
          now.getTime() >= Date.parse(a.created) &&
          now.getTime() - Date.parse(a.created) <
            (mode === "Daily Memory" ? 1 : 7) * 86400000,
      )
      .map((a) => a.lessonId),
  );
  const kinds = [
    "Recall",
    "Vocabulary",
    "Fill the gap",
    "True or false with reason",
    "Explain a connection",
    "Order the workflow",
    "Spot a mistake",
    "Compare alternatives",
    "Practical decision",
    "Teach back",
  ];
  const studied = new Set([
    ...(history.dailyLearning?.attempts.map((a) => a.studyId).filter(Boolean) ??
      []),
    ...(work?.submissions
      .filter((s) => s.target.startsWith("study:"))
      .map((s) => s.target.split(":")[1]) ?? []),
  ]);
  const sources = [
    ...lessons
      .filter((l) => eligible.has(l.id))
      .map((l) => ({ l, studyId: undefined as string | undefined })),
    ...advancedDays(lessons)
      .filter((d) => studied.has(d.study.id))
      .map((d) => ({
        l: advancedDayLesson(d.parent, d.study),
        studyId: d.study.id,
      })),
  ];
  const candidates: BrainQuestion[] = [];
  for (const { l, studyId } of sources) {
    const mistake = studyId
      ? undefined
      : work?.mistakes.filter((m) => m.lessonId === l.id).at(-1);
    const sourceWeak = studyId
      ? work?.submissions.some(
          (s) =>
            s.lessonId === l.id &&
            s.target.startsWith(`study:${studyId}:`) &&
            work.reviews
              .filter((r) => r.submissionId === s.id)
              .at(-1)
              ?.ratings.some((n) => n < 2),
        )
      : weakLessons.has(l.id);
    for (let k = 0; k < kinds.length; k++) {
      if (mode === "Vocabulary" && k !== 1 && k !== 2) continue;
      if (mode === "Practical Thinking" && k < 6) continue;
      for (
        let t = 0;
        t < ([1, 2, 3, 4].includes(k) ? l.terms.length : 1);
        t++
      ) {
        const term = l.terms[t];
        const prompts = [
          l.question,
          `Define ${term.term} and give an original example.`,
          `Fill the missing term and explain: ____ means ${term.definition}`,
          `True or false, with a reason: completing a checklist proves you can apply ${term.term} reliably.`,
          `Connect ${term.term} to “${l.objectives[0]}”.`,
          `Put these lesson steps into a sensible order and explain why: ${[...l.steps].reverse().slice(0, 3).join(" / ")}`,
          mistake
            ? `Your recorded mistake: ${mistake.problem}. Diagnose the cause and propose a check before reading your saved correction.`
            : `A teammate skips “${l.steps[0]}” while doing “${l.assignment}”. What might go wrong and how would you detect it?`,
          `Compare two choices for “${l.assignment}”. What stays constant and what evidence would decide?`,
          `You have ten minutes to improve “${l.assignment}”. Choose one action and a check, not a whole new production.`,
          `Explain “${l.simple}” to another learner using a tiny original demonstration.`,
        ];
        const q: BrainQuestion = {
          id: "",
          lessonId: l.id,
          ...(studyId ? { studyId } : {}),
          kind: kinds[k],
          prompt: prompts[k],
          model:
            k === 0
              ? `${l.answer}. ${l.simple}`
              : k === 1 || k === 2
                ? `${term.term}: ${term.definition}`
                : k === 3
                  ? "False. Completion is not practical evidence; repeated observed application is needed."
                  : k === 5
                    ? l.steps.join(" → ")
                    : k === 6 && mistake
                      ? `${mistake.cause}. Detect: ${mistake.detection}. Correct: ${mistake.correction}`
                      : `${l.simple} Check: ${l.criteria[0]}. ${l.steps[0]}`,
          response: "",
          rating: null,
        };
        q.itemKey = brainItemKey(q);
        const state = schedule[q.itemKey];
        const due = !!state && Date.parse(state.dueAt) <= now.getTime();
        const weak = state
          ? state.rating === 0
          : legacyWeak.has(q.itemKey) || !!sourceWeak;
        if (mode === "Weak Areas" && !weak) continue;
        if (
          ["Daily Memory", "Weekly"].includes(mode) &&
          !(studyId
            ? [
                ...(history.dailyLearning?.attempts ?? []),
                ...(work?.submissions ?? []),
              ].some(
                (a) =>
                  ("studyId" in a
                    ? a.studyId === studyId
                    : "target" in a &&
                      a.target.startsWith(`study:${studyId}:`)) &&
                  now.getTime() >= Date.parse(a.created) &&
                  now.getTime() - Date.parse(a.created) <
                    (mode === "Daily Memory" ? 1 : 7) * 86400000,
              )
            : recent.has(l.id)) &&
          !due
        )
          continue;
        q.ageBand = preferences.ageBand;
        q.difficulty = state?.nextDifficulty ?? preferences.difficulty;
        q.selectionReason = !state
          ? "new"
          : due
            ? state.rating === 0
              ? "due-retry"
              : "due-review"
            : "early-practice";
        candidates.push(q);
      }
    }
  }
  if (!candidates.length) return undefined;
  const tier = (q: BrainQuestion) =>
    ({ "due-retry": 0, "due-review": 1, new: 2, "early-practice": 3 })[
      q.selectionReason!
    ];
  const bank = [...new Map(candidates.map((q) => [q.itemKey, q])).values()];
  const chosen: BrainQuestion[] = [];
  const used = new Set<string>();
  const kindsUsed = new Set<string>();
  for (let i = 0; i < 10; i++) {
    let available = bank.filter((q) => !used.has(q.itemKey!));
    if (!available.length) available = bank; // Small vocabulary banks intentionally repeat, without advancing spacing twice.
    const bestTier = Math.min(...available.map(tier));
    available = available.filter((q) => tier(q) === bestTier);
    const varied = available.filter((q) => !kindsUsed.has(q.kind));
    if (varied.length) available = varied;
    available.sort((a, b) => {
      const ar = schedule[a.itemKey!],
        br = schedule[b.itemKey!];
      return (
        (ar && br ? Date.parse(ar.dueAt) - Date.parse(br.dueAt) : 0) ||
        a.itemKey!.localeCompare(b.itemKey!)
      );
    });
    // Rotate new items; due retries/reviews keep earliest-due priority.
    const pick =
      bestTier === 2
        ? available[prior.length % available.length]
        : available[0];
    chosen.push({ ...pick, id: crypto.randomUUID() });
    used.add(pick.itemKey!);
    kindsUsed.add(pick.kind);
  }
  return {
    id: crypto.randomUUID(),
    mode,
    created: now.toISOString(),
    questions: chosen,
  };
}

export function validateBrain(v: unknown): asserts v is BrainState | undefined {
  if (v === undefined) return;
  const d = v as BrainState;
  const ids = new Set();
  if (
    !d ||
    d.version !== 1 ||
    !Array.isArray(d.sessions) ||
    d.sessions.length > 500
  )
    throw new Error("Invalid Brain history");
  for (const s of d.sessions) {
    if (
      !s ||
      typeof s.id !== "string" ||
      ids.has(s.id) ||
      !brainModes.includes(s.mode) ||
      !Number.isFinite(Date.parse(s.created)) ||
      !Array.isArray(s.questions) ||
      s.questions.length !== 10
    )
      throw new Error("Invalid Brain session");
    ids.add(s.id);
    for (const q of s.questions) {
      if (
        !q ||
        ids.has(q.id) ||
        ![q.id, q.lessonId, q.kind, q.prompt, q.model].every(
          (x) => typeof x === "string" && x.length > 0 && x.length <= 10000,
        ) ||
        (q.studyId !== undefined &&
          (typeof q.studyId !== "string" ||
            !q.studyId ||
            q.studyId.length > 200)) ||
        typeof q.response !== "string" ||
        q.response.length > 5000 ||
        ![null, 0, 1].includes(q.rating) ||
        (q.rating !== null && !q.response.trim())
      )
        throw new Error("Invalid Brain question");
      ids.add(q.id);
    }
  }
  validateBrainScheduling(d);
}
export function validateBrainTransition(
  before: BrainState | undefined,
  after: BrainState | undefined,
) {
  validateBrain(after);
  const previousRepetitions = before?.repetitions ?? [];
  const repetitions = after?.repetitions ?? [];
  if (
    repetitions.length < previousRepetitions.length ||
    previousRepetitions.some(
      (r, i) => JSON.stringify(r) !== JSON.stringify(repetitions[i]),
    )
  )
    throw new Error("Brain repetition history is append-only.");
  const old = before?.sessions ?? [];
  const next = after?.sessions ?? [];
  if (next.length < old.length)
    throw new Error("Brain sessions cannot be deleted.");
  for (let i = 0; i < old.length; i++) {
    const a = old[i];
    const b = next[i];
    if (!b || a.id !== b.id || a.mode !== b.mode || a.created !== b.created)
      throw new Error("Brain session identity is immutable.");
    a.questions.forEach((q, j) => {
      const r = b.questions[j];
      if (
        JSON.stringify({ ...q, response: "", rating: null }) !==
          JSON.stringify({ ...r, response: "", rating: null }) ||
        (q.response && q.response !== r.response) ||
        (q.rating !== null && q.rating !== r.rating)
      )
        throw new Error(
          "Saved Brain answers and ratings are immutable; start a new retry session.",
        );
    });
  }
}
