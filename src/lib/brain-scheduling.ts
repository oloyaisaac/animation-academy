import type { BrainQuestion, BrainState } from "./brain";

export const brainAgeBands = ["child", "teen", "adult"] as const;
export type BrainAgeBand = (typeof brainAgeBands)[number];
export type BrainPreferences = { ageBand: BrainAgeBand; difficulty: number };
export type BrainRepetition = {
  id: string;
  sessionId: string;
  questionId: string;
  itemKey: string;
  rating: number;
  ratedAt: string;
  ageBand: BrainAgeBand;
  difficulty: number;
  attempts: number;
  failures: number;
  streak: number;
  nextDifficulty: number;
  intervalMinutes: number;
  dueAt: string;
};
export const defaultBrainPreferences = (
  learner = "adult",
): BrainPreferences => ({
  ageBand: learner === "young" ? "child" : "adult",
  difficulty: learner === "young" ? 1 : 3,
});
/** Source fingerprint, not an identity/security hash. Age/difficulty never alter the item's identity. */
export function brainItemKey(
  q: Pick<BrainQuestion, "lessonId" | "studyId" | "kind" | "prompt" | "model">,
) {
  let hash = 2166136261;
  const source = JSON.stringify([q.prompt, q.model]);
  for (let i = 0; i < source.length; i++)
    hash = Math.imul(hash ^ source.charCodeAt(i), 16777619) >>> 0;
  return `${q.lessonId}${q.studyId ? `:study:${q.studyId}` : ""}:${q.kind}:${hash.toString(16).padStart(8, "0")}`;
}
export function brainSchedule(
  brain?: BrainState,
): Record<string, BrainRepetition> {
  return Object.fromEntries(
    (brain?.repetitions ?? []).map((r) => [r.itemKey, r]),
  );
}
export function nextBrainRepetition(
  q: BrainQuestion,
  sessionId: string,
  rating: number,
  previous: BrainRepetition | undefined,
  now: Date,
  id = crypto.randomUUID(),
): BrainRepetition {
  if (
    !q.itemKey ||
    !q.ageBand ||
    !q.difficulty ||
    ![0, 1].includes(rating) ||
    !Number.isFinite(now.getTime())
  )
    throw new Error("Invalid scheduling input");
  let streak = previous?.streak ?? 0;
  const failures = (previous?.failures ?? 0) + (rating === 0 ? 1 : 0);
  let nextDifficulty = previous?.nextDifficulty ?? q.difficulty;
  let intervalMinutes = previous?.intervalMinutes ?? 0;
  let dueAt = previous?.dueAt ?? now.toISOString();
  if (rating === 0) {
    streak = 0;
    nextDifficulty = Math.max(1, q.difficulty - 1);
    intervalMinutes =
      q.ageBand === "child" ? 10 : q.ageBand === "teen" ? 20 : 30;
    dueAt = new Date(now.getTime() + intervalMinutes * 60000).toISOString();
  } else if (
    !previous ||
    (previous.sessionId !== sessionId &&
      now.getTime() >= Date.parse(previous.dueAt))
  ) {
    streak++;
    nextDifficulty = Math.min(5, q.difficulty + (streak % 2 === 0 ? 1 : 0));
    intervalMinutes =
      [1440, 4320, 10080, 20160, 43200][Math.min(streak - 1, 4)] *
      (q.ageBand === "child" ? 0.5 : q.ageBand === "teen" ? 0.75 : 1);
    dueAt = new Date(now.getTime() + intervalMinutes * 60000).toISOString();
  }
  // Early practice / duplicate items in a small session never inflate successful spacing or difficulty.
  return {
    id,
    sessionId,
    questionId: q.id,
    itemKey: q.itemKey,
    rating,
    ratedAt: now.toISOString(),
    ageBand: q.ageBand,
    difficulty: q.difficulty,
    attempts: (previous?.attempts ?? 0) + 1,
    failures,
    streak,
    nextDifficulty,
    intervalMinutes,
    dueAt,
  };
}
export function rateBrainQuestion(
  brain: BrainState,
  sessionId: string,
  questionId: string,
  rating: number,
  now = new Date(),
): BrainState {
  if (!Number.isFinite(now.getTime())) throw new Error("Invalid review time");
  const session = brain.sessions.find((s) => s.id === sessionId);
  const question = session?.questions.find((q) => q.id === questionId);
  if (
    !session ||
    !question ||
    !question.response.trim() ||
    question.rating !== null ||
    ![0, 1].includes(rating)
  )
    throw new Error(
      "Save an unrated answer before recording one recall check.",
    );
  if (now.getTime() < Date.parse(session.created))
    throw new Error("The review time cannot precede the session.");
  const repetitions = brain.repetitions ?? [];
  const previous = question.itemKey
    ? brainSchedule(brain)[question.itemKey]
    : undefined;
  if (previous && now.getTime() < Date.parse(previous.ratedAt))
    throw new Error(
      "The review time cannot precede this item's previous rating.",
    );
  return {
    ...brain,
    sessions: brain.sessions.map((s) =>
      s.id === sessionId
        ? {
            ...s,
            questions: s.questions.map((q) =>
              q.id === questionId ? { ...q, rating } : q,
            ),
          }
        : s,
    ),
    ...(question.itemKey
      ? {
          repetitions: [
            ...repetitions,
            nextBrainRepetition(question, sessionId, rating, previous, now),
          ],
        }
      : {}),
  };
}
export function brainSupport(ageBand: BrainAgeBand, difficulty: number) {
  const age =
    ageBand === "child"
      ? "Younger support: draw or explain aloud; a guardian may write your words. Use one tiny example and take a break if needed."
      : ageBand === "teen"
        ? "Teen support: use your own example, explain your reasoning, and keep the scope manageable."
        : "Adult support: explain the reasoning and connect it to an inspectable production decision.";
  const challenge = [
    "Use the lesson example as a scaffold and name one observation.",
    "Give one original example with a short reason.",
    "Explain the idea independently and describe how to check it.",
    "Compare two alternatives under one clear constraint.",
    "Transfer to an unfamiliar original subject and explain a reproducible check.",
  ][difficulty - 1];
  return `${age} Level ${difficulty}: ${challenge}`;
}
export function validateBrainScheduling(brain: BrainState) {
  const p = brain.preferences;
  if (
    p !== undefined &&
    (!p ||
      !brainAgeBands.includes(p.ageBand) ||
      !Number.isInteger(p.difficulty) ||
      p.difficulty < 1 ||
      p.difficulty > 5)
  )
    throw new Error("Invalid Brain preferences");
  if (
    brain.repetitions !== undefined &&
    (!Array.isArray(brain.repetitions) || brain.repetitions.length > 5000)
  )
    throw new Error("Invalid Brain repetition history");
  const byItem: Record<string, BrainRepetition> = {};
  const ids = new Set<string>();
  const rated = new Set<string>();
  for (const r of brain.repetitions ?? []) {
    const s = brain.sessions.find((s) => s.id === r?.sessionId);
    const q = s?.questions.find((q) => q.id === r.questionId);
    if (
      !r ||
      typeof r.id !== "string" ||
      !r.id ||
      ids.has(r.id) ||
      rated.has(r.questionId) ||
      !s ||
      !q ||
      !q.itemKey ||
      q.rating !== r.rating ||
      typeof r.ratedAt !== "string" ||
      !Number.isFinite(Date.parse(r.ratedAt)) ||
      Date.parse(r.ratedAt) < Date.parse(s.created) ||
      (byItem[q.itemKey] &&
        Date.parse(r.ratedAt) < Date.parse(byItem[q.itemKey].ratedAt))
    )
      throw new Error("Invalid Brain repetition provenance");
    const expected = nextBrainRepetition(
      q,
      s.id,
      r.rating,
      byItem[q.itemKey],
      new Date(r.ratedAt),
      r.id,
    );
    if (
      Object.keys(expected).length !== Object.keys(r).length ||
      Object.entries(expected).some(
        ([key, value]) => r[key as keyof BrainRepetition] !== value,
      )
    )
      throw new Error("Brain schedule must match saved recall history");
    ids.add(r.id);
    rated.add(q.id);
    byItem[q.itemKey] = r;
  }
  for (const s of brain.sessions)
    for (const q of s.questions) {
      if (
        q.itemKey !== undefined ||
        q.ageBand !== undefined ||
        q.difficulty !== undefined ||
        q.selectionReason !== undefined
      ) {
        if (
          q.itemKey !== brainItemKey(q) ||
          !brainAgeBands.includes(q.ageBand!) ||
          !Number.isInteger(q.difficulty) ||
          q.difficulty! < 1 ||
          q.difficulty! > 5 ||
          !["due-retry", "due-review", "new", "early-practice"].includes(
            q.selectionReason!,
          )
        )
          throw new Error("Invalid Brain item metadata");
        if (q.rating !== null && !rated.has(q.id))
          throw new Error(
            "A scheduled recall rating needs its repetition receipt",
          );
      }
    }
}
