import type { Lesson } from "./curriculum";
import type { RecordData } from "./studio";

export const difficultyLevels = [
  {
    name: "Supported",
    instruction:
      "Use the worked example and a paper template. Make one tiny sample; ask a guardian to read the brief aloud.",
  },
  {
    name: "Guided",
    instruction:
      "Follow the lesson steps, then make one original change and label it.",
  },
  {
    name: "Independent",
    instruction:
      "Work from the brief without copying the example. Save an A/B comparison and explain your choice.",
  },
  {
    name: "Stretch",
    instruction:
      "Add one production constraint (time, format or continuity). Compare two solutions under the same constraint.",
  },
  {
    name: "Transfer",
    instruction:
      "Use an unfamiliar original subject; write a handoff another person can reproduce and test it without your explanation.",
  },
] as const;
export const reflectionPrompts = [
  "What did you make?",
  "Which objective does the evidence demonstrate?",
  "What did you predict and what actually happened?",
  "Which mistake did you detect?",
  "What changed between versions?",
  "What feedback did your partner give?",
  "What will you revise next, and why?",
];
export const dailyTiming = [10, 10, 25, 15, 35, 10, 5, 10];
export const timingLabels = [
  "Review",
  "Scenario",
  "Lesson",
  "Questions",
  "Exercises",
  "Shared work",
  "Reflection",
  "Save and checklist",
];
export type WorkKind =
  "exercise" | "scenario" | "shared" | "weekly" | "revision";
export type LearningSubmission = {
  id: string;
  lessonId: string;
  kind: WorkKind;
  target: string;
  brief: string;
  criteria: string[];
  response: string;
  evidenceId: string;
  evidenceVersion: number;
  level: number;
  created: string;
};
export type WorkReview = {
  id: string;
  submissionId: string;
  ratings: number[];
  observations: string[];
  reviewer: string;
  created: string;
  basis: "household-review";
};
export type PersonalMistake = {
  id: string;
  lessonId: string;
  problem: string;
  cause: string;
  detection: string;
  correction: string;
  before: string;
  after: string;
  created: string;
};
export type DayPlan = {
  level: number;
  timing: number[];
  checklist: string[];
  reflection: string[];
  draft: string;
};
export type LearningSystem = {
  version: 1;
  submissions: LearningSubmission[];
  reviews: WorkReview[];
  mistakes: PersonalMistake[];
  plans: Record<string, DayPlan>;
};
export const emptyLearningSystem = (): LearningSystem => ({
  version: 1,
  submissions: [],
  reviews: [],
  mistakes: [],
  plans: {},
});
export type WorkBrief = {
  kind: WorkKind;
  target: string;
  title: string;
  prompt: string;
  output: string;
  minutes: number;
  steps: string[];
  criteria: string[];
  model: string;
};
export function exerciseBriefs(l: Lesson): WorkBrief[] {
  if (l.beginner)
    return l.beginner.exercises.map((e, i) => ({
      ...e,
      kind: "exercise",
      target: `exercise-${i + 1}`,
      prompt: `${e.prompt} Materials: ${e.materials.join("; ")}. Common mistakes: ${e.mistakes.join("; ")}`,
    }));
  const actions = [
    [
      "Observe and annotate",
      `Study the original example and ${l.terms[0].term}. Mark three places where the idea is visible or inspectable.`,
      "One annotated sketch, frame chart or notes page",
      5,
    ],
    [
      "Build a small first pass",
      `Make the smallest useful part of “${l.assignment}”. ${l.steps[0]}`,
      "A saved first-pass sample, not a polished project",
      7,
    ],
    [
      "Compare one variable",
      `Duplicate the first pass. ${l.steps[1] || l.steps[0]} Change just one choice and compare the result.`,
      "Labelled A/B samples and one observed difference",
      8,
    ],
    [
      "Diagnose and repair",
      `Check your A/B samples against “${l.criteria[0]}”. Locate one mismatch and revise it without overwriting the original.`,
      "Before/after samples with the correction marked",
      8,
    ],
    [
      "Transfer and hand off",
      `Apply the corrected choice to an original subject within “${l.assignment}”. Give a teammate enough notes to check it.`,
      "One original mini-output plus versioned handoff notes",
      7,
    ],
  ] as const;
  return actions.map(([title, prompt, output, minutes], i) => ({
    kind: "exercise",
    target: `exercise-${i + 1}`,
    title,
    prompt,
    output,
    minutes,
    steps: [
      "Read the relevant explanation before making the sample.",
      i === 0 ? l.steps[0] : l.steps[Math.min(i, l.steps.length - 1)],
      "Save a numbered version in My workspace; explain what can be checked.",
    ],
    criteria: [
      l.criteria[0],
      `Output includes: ${output}.`,
      "Observation explains a specific decision and its result.",
    ],
    model: `${l.simple} Use this check: ${l.criteria[0]}. A good submission shows the sample and the observation, not just a claim of success.`,
  }));
}
export function scenarioBrief(l: Lesson): WorkBrief {
  if (l.beginner)
    return {
      ...l.beginner.scenario,
      kind: "scenario",
      target: "scenario",
      minutes: 10,
    };
  return {
    kind: "scenario",
    target: "scenario",
    title: "Production desk challenge",
    minutes: 10,
    prompt: `You are preparing “${l.assignment}” for an original community cartoon. A teammate says the result is attractive but cannot tell whether it meets “${l.objectives[0]}”. You have ten minutes and no new paid tools. Choose what to inspect, propose a focused repair, and write a verifiable handoff. Do not simply repeat all five exercises.`,
    output: "An independent diagnosis, priority decision, test and handoff",
    steps: [
      "Name the production problem and the evidence you need.",
      "Choose one repair and explain the trade-off.",
      "Specify the pass/fail check and what the teammate receives.",
    ],
    criteria: [
      "Diagnosis uses the lesson concept accurately.",
      "Repair fits the time/tool constraint and explains a trade-off.",
      "Handoff names a test, saved evidence and the next owner.",
    ],
    model: `Inspect the output against “${l.criteria[0]}”. ${l.simple} Choose a single change, preserve the original as version A and label the repair B. Ask the teammate to compare both against the same objective. Report an observed result or clearly label an untested prediction.`,
  };
}
export function sharedBrief(l: Lesson): WorkBrief {
  if (l.beginner)
    return {
      ...l.beginner.shared,
      kind: "shared",
      target: "shared",
      minutes: 10,
    };
  return {
    kind: "shared",
    target: "shared",
    title: "Two creators, one reviewable decision",
    minutes: 10,
    prompt: `${l.shared} One learner makes or explains the first choice while the other observes and records a concrete question; then swap roles. Each learner saves their own contribution and evidence in their profile.`,
    output: "One joint mini-output and two separately attributed contributions",
    steps: [
      "Agree on one observable success criterion.",
      "Swap maker and observer roles halfway through.",
      "Record your contribution, your partner's feedback and the joint decision.",
    ],
    criteria: [
      "Own contribution is identifiable.",
      "Partner feedback and role swap are recorded.",
      l.criteria[0],
    ],
    model:
      "A useful contribution names who did what, the shared output/version, and how one observation changed the decision. A joint title alone does not demonstrate either learner's skill.",
  };
}
export function weeklyBrief(l: Lesson, order: Lesson[]): WorkBrief {
  const index = Math.max(
    0,
    order.findIndex((x) => x.id === l.id),
  );
  const week = Math.floor(index / 5) + 1;
  if (l.beginner?.project)
    return {
      ...l.beginner.project,
      kind: "weekly",
      target: `week-${week}`,
      minutes: 60,
    };
  const group = order.slice((week - 1) * 5, week * 5);
  return {
    kind: "weekly",
    target: `week-${week}`,
    title: `Week ${week}: original production study`,
    minutes: 60,
    prompt: `Combine the taught work from ${group.map((x) => x.title).join("; ")} into one small original production study. This is a multi-session project, not extra work to squeeze into today's two hours. Materials: paper, pencil and your existing offline tools. Do not introduce unstudied production methods.`,
    output:
      "Original brief, individual samples, shared assembly, evidence index and reflection",
    steps: [
      "Milestone 1: agree on a tiny story/output and assign individual roles.",
      "Milestone 2: each learner makes a sample using a taught lesson and saves their own version.",
      "Milestone 3: combine or display the samples; swap reviewer roles and record differences.",
      "Milestone 4: repair one issue, submit the shared output plus your own contribution, and answer the reflection prompts.",
    ],
    criteria: [
      "Evidence applies at least two lessons in this week.",
      "Individual and shared contributions are separately attributed.",
      "Before/after review, source/version index and reflection are inspectable.",
    ],
    model: `Keep the scope small: a labelled study board or short offline sample can demonstrate the week's ideas. Link the contributing lesson IDs (${group.map((x) => x.id).join(", ")}), preserve each source version and explain one revision after feedback.`,
  };
}
export function eligibleEvidence(
  records: RecordData[],
  learner: string,
  id: string,
  version?: number,
) {
  return records.find(
    (r) =>
      r.id === id &&
      r.kind === "workspace" &&
      [learner, "shared"].includes(String(r.owner)) &&
      (version === undefined ||
        r.version === version ||
        r.history.some((h) => h.version === version)),
  );
}
/** Old attempts remain reviewable but cannot unlock a newly authored production problem. */
export function canRevealWorkModel(
  brief: WorkBrief,
  history: LearningSubmission[],
): boolean {
  return history.some(
    (s) =>
      s.kind === brief.kind &&
      s.target === brief.target &&
      s.brief === brief.prompt &&
      JSON.stringify(s.criteria) === JSON.stringify(brief.criteria),
  );
}
export function submitWork(
  brief: WorkBrief,
  lessonId: string,
  response: string,
  evidence: RecordData | undefined,
  level: number,
  learner: string,
): LearningSubmission {
  if (brief.kind === "scenario" && learner !== "adult")
    throw new Error(
      "Independent scenarios are for the primary adult learner only.",
    );
  if (response.trim().length < 30 || response.length > 5000)
    throw new Error(
      "Describe your output and observation in 30–5000 characters.",
    );
  if (!evidence || !eligibleEvidence([evidence], learner, evidence.id))
    throw new Error(
      "Choose your own or shared saved workspace evidence first.",
    );
  if (!Number.isInteger(level) || level < 0 || level > 4)
    throw new Error("Choose a difficulty level.");
  return {
    id: crypto.randomUUID(),
    lessonId,
    kind: brief.kind,
    target: brief.target,
    brief: brief.prompt,
    criteria: [...brief.criteria],
    response: response.trim(),
    evidenceId: evidence.id,
    evidenceVersion: evidence.version,
    level,
    created: new Date().toISOString(),
  };
}
export function workStatus(
  s: LearningSubmission | undefined,
  reviews: WorkReview[],
): string {
  if (!s) return "not-started";
  const r = reviews.filter((r) => r.submissionId === s.id).at(-1);
  return !r
    ? "submitted"
    : r.ratings.every((n) => n === 2)
      ? "demonstrated"
      : "needs-improvement";
}
export function reviewWork(
  s: LearningSubmission,
  ratings: number[],
  observations: string[],
  reviewer: string,
): WorkReview {
  if (
    ratings.length !== s.criteria.length ||
    ratings.some((n) => !Number.isInteger(n) || n < 0 || n > 2) ||
    observations.length !== ratings.length ||
    observations.some((t) => t.trim().length < 10 || t.length > 2000) ||
    reviewer.trim().length < 2 ||
    reviewer.length > 120
  )
    throw new Error(
      "Rate every criterion 0–2 and add a specific observation (10+ characters) and reviewer name/role.",
    );
  return {
    id: crypto.randomUUID(),
    submissionId: s.id,
    ratings: [...ratings],
    observations: observations.map((s) => s.trim()),
    reviewer: reviewer.trim(),
    created: new Date().toISOString(),
    basis: "household-review",
  };
}
const text = (s: unknown, min = 1, max = 10000): s is string =>
  typeof s === "string" && s.trim().length >= min && s.length <= max;
const dated = (s: unknown) => text(s) && Number.isFinite(Date.parse(s));
export function validateLearningSystem(
  v: unknown,
  learner: string,
): asserts v is LearningSystem | undefined {
  if (v === undefined) return;
  const d = v as LearningSystem;
  if (
    !d ||
    d.version !== 1 ||
    !Array.isArray(d.submissions) ||
    !Array.isArray(d.reviews) ||
    !Array.isArray(d.mistakes) ||
    !d.plans ||
    typeof d.plans !== "object" ||
    Array.isArray(d.plans) ||
    [d.submissions, d.reviews, d.mistakes].some((a) => a.length > 3000)
  )
    throw new Error("Invalid learning system history");
  const ids = new Set<string>();
  for (const s of d.submissions) {
    if (
      !s ||
      !["exercise", "scenario", "shared", "weekly", "revision"].includes(
        s.kind,
      ) ||
      (s.kind === "scenario" && learner !== "adult") ||
      ![s.id, s.lessonId, s.target, s.brief, s.evidenceId].every((x) =>
        text(x),
      ) ||
      !text(s.response, 30, 5000) ||
      !Array.isArray(s.criteria) ||
      s.criteria.length !== 3 ||
      !s.criteria.every((x) => text(x)) ||
      !Number.isInteger(s.evidenceVersion) ||
      s.evidenceVersion < 1 ||
      !Number.isInteger(s.level) ||
      s.level < 0 ||
      s.level > 4 ||
      !dated(s.created) ||
      ids.has(s.id)
    )
      throw new Error("Invalid learning submission");
    ids.add(s.id);
  }
  for (const r of d.reviews) {
    const s = d.submissions.find((s) => s.id === r?.submissionId);
    if (
      !s ||
      !text(r.id) ||
      ids.has(r.id) ||
      r.basis !== "household-review" ||
      !dated(r.created) ||
      !Array.isArray(r.ratings) ||
      !Array.isArray(r.observations)
    )
      throw new Error("Invalid learning review");
    reviewWork(s, r.ratings, r.observations, r.reviewer);
    ids.add(r.id);
  }
  for (const m of d.mistakes) {
    if (
      !m ||
      ![
        m.id,
        m.lessonId,
        m.problem,
        m.cause,
        m.detection,
        m.correction,
        m.before,
        m.after,
      ].every((x) => text(x, 1, 2000)) ||
      !dated(m.created) ||
      ids.has(m.id)
    )
      throw new Error("Invalid personal mistake");
    ids.add(m.id);
  }
  for (const [id, p] of Object.entries(d.plans)) {
    if (
      !text(id) ||
      !p ||
      !Number.isInteger(p.level) ||
      p.level < 0 ||
      p.level > 4 ||
      !Array.isArray(p.timing) ||
      p.timing.length !== 8 ||
      p.timing.some((n) => !Number.isInteger(n) || n < 0 || n > 240) ||
      !Array.isArray(p.checklist) ||
      p.checklist.some((x) => !timingLabels.includes(x)) ||
      !Array.isArray(p.reflection) ||
      p.reflection.length !== 7 ||
      p.reflection.some((s) => typeof s !== "string" || s.length > 2000) ||
      typeof p.draft !== "string" ||
      p.draft.length > 5000
    )
      throw new Error("Invalid day plan");
  }
}
export function validateLearningTransition(
  before: LearningSystem | undefined,
  after: LearningSystem | undefined,
  learner: string,
  records: RecordData[],
) {
  validateLearningSystem(after, learner);
  for (const key of ["submissions", "reviews", "mistakes"] as const) {
    const old = before?.[key] ?? [];
    const next = after?.[key] ?? [];
    if (
      next.length < old.length ||
      old.some((v, i) => JSON.stringify(v) !== JSON.stringify(next[i]))
    )
      throw new Error("Learning histories are append-only; submit a revision.");
  }
  for (const s of (after?.submissions ?? []).slice(
    before?.submissions.length ?? 0,
  ))
    if (!eligibleEvidence(records, learner, s.evidenceId, s.evidenceVersion))
      throw new Error(
        "Submission requires accessible versioned workspace evidence.",
      );
  for (const s of (after?.submissions ?? []).slice(
    before?.submissions.length ?? 0,
  )) {
    if (s.kind !== "revision") continue;
    const original = after?.submissions.find(
      (o) => o.id === s.target && o.lessonId === s.lessonId,
    );
    if (
      !original ||
      original.id === s.id ||
      (original.evidenceId === s.evidenceId &&
        original.evidenceVersion === s.evidenceVersion)
    )
      throw new Error(
        "A revision needs its source submission and a different saved evidence version.",
      );
  }
}
/** Resolve revision provenance without changing historical target IDs. */
export function workStudyId(
  submission: LearningSubmission,
  data: LearningSystem,
): string | undefined {
  const seen = new Set<string>();
  let current: LearningSubmission | undefined = submission;
  while (current && !seen.has(current.id)) {
    seen.add(current.id);
    if (current.target.startsWith("study:"))
      return current.target.split(":")[1];
    current =
      current.kind === "revision"
        ? data.submissions.find((s) => s.id === current!.target)
        : undefined;
  }
  return undefined;
}
export function revisionTargets(d: LearningSystem) {
  return d.submissions
    .filter((s) => workStatus(s, d.reviews) === "needs-improvement")
    .filter(
      (s) =>
        !d.submissions.some((r) => r.kind === "revision" && r.target === s.id),
    );
}
export function revisionBrief(
  s: LearningSubmission,
  lesson?: Lesson,
  reviews: WorkReview[] = [],
): WorkBrief {
  const challenge = lesson?.beginner?.revisionScenario;
  if (challenge && s.lessonId === lesson.id) {
    const review = reviews.filter((r) => r.submissionId === s.id).at(-1);
    const weakIndex = review
      ? review.ratings.indexOf(Math.min(...review.ratings))
      : -1;
    const weak =
      weakIndex >= 0
        ? s.criteria[weakIndex]
        : "Read the saved rubric review before selecting a repair";
    const observation =
      weakIndex >= 0 ? review?.observations[weakIndex] : undefined;
    return {
      ...challenge,
      kind: "revision",
      target: s.id,
      minutes: 35,
      prompt: `${challenge.prompt} Actual revision source excerpt: ${s.brief.slice(0, 1000)}. Weakest reviewed criterion: ${weak}. ${observation ? `Saved reviewer observation: ${observation}.` : "No new weakness is inferred."} Your prior reasoning excerpt: ${s.response.slice(0, 1000)}`,
      output: `${challenge.output} Respond to: ${weak}.`,
      // Preserve the captured rubric basis and original submission target.
      criteria: s.criteria,
      steps: [...challenge.steps, ...(lesson?.beginner?.revisionGuide ?? [])],
    };
  }
  return {
    kind: "revision",
    target: s.id,
    title: "Planned correction — no new topic",
    minutes: 35,
    prompt: `Revisit your actual submitted work: ${s.response} Use the review observations to correct one weakness. Preserve the original evidence and submit a new version; explain the difference.`,
    output:
      "Original and corrected versions, review response and new observation",
    steps: [
      "Read the actual rubric review.",
      "Correct the lowest-rated criterion.",
      "Compare before/after and resubmit for review.",
    ],
    criteria: s.criteria,
    model:
      "A correction responds to the actual observation and shows a changed artifact. Repeating the earlier explanation is not evidence of a repair.",
  };
}
/** Household evidence over time, never a checklist or viewing-based award. */
export function competencyStatus(d: LearningSystem, lessonId: string) {
  const successful = d.submissions.filter(
    (s) =>
      s.lessonId === lessonId &&
      ["exercise", "scenario", "revision"].includes(s.kind) &&
      workStatus(s, d.reviews) === "demonstrated",
  );
  const days = new Set(successful.map((s) => s.created.slice(0, 10)));
  const versions = new Set(
    successful.map((s) => `${s.evidenceId}:${s.evidenceVersion}`),
  );
  if (
    days.size >= 3 &&
    versions.size >= 3 &&
    successful.some((s) => s.level === 4)
  )
    return "mastered";
  return successful.length
    ? "demonstrated"
    : d.submissions.some((s) => s.lessonId === lessonId)
      ? "in-progress"
      : "not-started";
}
