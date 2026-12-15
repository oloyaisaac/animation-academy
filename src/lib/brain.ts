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
  kind: string;
  prompt: string;
  model: string;
  response: string;
  rating: number | null;
};
export type BrainSession = {
  id: string;
  mode: BrainMode;
  created: string;
  questions: BrainQuestion[];
};
export type BrainState = { version: 1; sessions: BrainSession[] };
export function buildBrainSession(
  mode: BrainMode,
  lessons: Lesson[],
  history: {
    completed: string[];
    dailyLearning?: DailyLearning;
    learningSystem?: LearningSystem;
    brain?: BrainState;
  },
  now = new Date(),
): BrainSession | undefined {
  const work = history.learningSystem;
  const eligible = new Set([
    ...history.completed,
    ...(history.dailyLearning?.attempts.map((a) => a.lessonId) ?? []),
    ...(work?.submissions.map((s) => s.lessonId) ?? []),
  ]);
  const weak = new Set([
    ...(work?.mistakes.map((m) => m.lessonId) ?? []),
    ...(work?.submissions
      .filter((s) =>
        work.reviews.some(
          (r) => r.submissionId === s.id && r.ratings.some((n) => n < 2),
        ),
      )
      .map((s) => s.lessonId) ?? []),
    ...(history.brain?.sessions.flatMap((s) =>
      s.questions.filter((q) => q.rating === 0).map((q) => q.lessonId),
    ) ?? []),
  ]);
  const recent = new Set(
    [...(history.dailyLearning?.attempts ?? []), ...(work?.submissions ?? [])]
      .filter(
        (a) =>
          now.getTime() - Date.parse(a.created) <
          (mode === "Daily Memory" ? 1 : 7) * 86400000,
      )
      .map((a) => a.lessonId),
  );
  const prior = history.brain?.sessions ?? [];
  let pool = lessons.filter(
    (l) =>
      eligible.has(l.id) &&
      (mode !== "Weak Areas" || weak.has(l.id)) &&
      (!["Daily Memory", "Weekly"].includes(mode) || recent.has(l.id)),
  );
  pool = pool.sort((a, b) => {
    const urgency = (l: Lesson) => {
      const last = prior
        .flatMap((s) => s.questions.map((q) => ({ ...q, date: s.created })))
        .filter((q) => q.lessonId === l.id)
        .at(-1);
      return (
        (weak.has(l.id) ? 100 : 0) +
        (!last
          ? 50
          : last.rating === 0
            ? 40
            : Math.min(
                30,
                Math.floor((now.getTime() - Date.parse(last.date)) / 86400000),
              ))
      );
    };
    return urgency(b) - urgency(a);
  });
  if (!pool.length) return undefined;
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
  const questions = Array.from({ length: 10 }, (_, i): BrainQuestion => {
    const l = pool[(i + prior.length) % pool.length];
    const term = l.terms[i % l.terms.length];
    const mistake = work?.mistakes.filter((m) => m.lessonId === l.id).at(-1);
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
    const k =
      mode === "Vocabulary"
        ? 1 + (i % 2)
        : mode === "Practical Thinking"
          ? 6 + (i % 4)
          : i;
    return {
      id: crypto.randomUUID(),
      lessonId: l.id,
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
  });
  return {
    id: crypto.randomUUID(),
    mode,
    created: now.toISOString(),
    questions,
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
    for (const q of s.questions)
      if (
        !q ||
        ![q.id, q.lessonId, q.kind, q.prompt, q.model].every(
          (x) => typeof x === "string" && x.length > 0 && x.length <= 10000,
        ) ||
        typeof q.response !== "string" ||
        q.response.length > 5000 ||
        ![null, 0, 1].includes(q.rating) ||
        (q.rating !== null && !q.response.trim())
      )
        throw new Error("Invalid Brain question");
  }
}
export function validateBrainTransition(
  before: BrainState | undefined,
  after: BrainState | undefined,
) {
  validateBrain(after);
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
