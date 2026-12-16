import type { Lesson } from "./curriculum";

/** Versioned, source-grounded daily knowledge practice. Never awards competency. */
export type DailyQuestion = {
  id: string;
  kind: "recall" | "vocabulary" | "explanation" | "application" | "comparison";
  prompt: string;
  model: string;
  criteria: string[];
};
export type DailyAttempt = {
  studyId?: string;
  id: string;
  lessonId: string;
  questionId: string;
  contentVersion: 1;
  prompt: string;
  model: string;
  criteria: string[];
  response: string;
  created: string;
  basis: "ungraded-practice";
};
export type DailyLearning = { version: 1; attempts: DailyAttempt[] };
export function dailyQuestions(lesson: Lesson): DailyQuestion[] {
  const term = lesson.terms[0];
  const questions: DailyQuestion[] = [
    {
      id: "recall",
      kind: "recall",
      prompt: lesson.question,
      model: `${lesson.answer}. ${lesson.simple}`,
      criteria: [
        "Answer the question directly.",
        "Explain using an observation from the lesson.",
      ],
    },
    {
      id: "vocabulary",
      kind: "vocabulary",
      prompt: `Explain ${term.term} in your own words and give an example for “${lesson.assignment}”.`,
      model: `${term.term}: ${term.definition} Apply it while working on: ${lesson.assignment}. ${lesson.steps[0]}`,
      criteria: [
        "Keep the term’s meaning accurate.",
        "Connect the example to today's output.",
      ],
    },
    {
      id: "explanation",
      kind: "explanation",
      prompt: `Why does this objective matter: “${lesson.objectives[0]}”? Describe what a viewer or teammate could observe.`,
      model: `${lesson.detailed} A useful explanation identifies visible or audible evidence, rather than saying only that the result looks good.`,
      criteria: [
        "Explain a reason, not just a definition.",
        "Name visible, audible or inspectable evidence.",
      ],
    },
    {
      id: "application",
      kind: "application",
      prompt: `Plan your first small test for “${lesson.assignment}”. What will you make, check and save? Do not claim you have made it yet.`,
      model: `Start with: ${lesson.steps[0]} Then: ${lesson.steps[1] || lesson.steps[0]} Save the attempt and its observation. ${lesson.submission}`,
      criteria: [
        "Name a manageable first action.",
        "Specify a check and an inspectable saved output.",
      ],
    },
    {
      id: "comparison",
      kind: "comparison",
      prompt: `Compare two possible attempts at “${lesson.assignment}”: one follows “${lesson.steps[0]}”; the other skips it. Predict a specific difference and describe how you would test your prediction.`,
      model: `Use the lesson's objective “${lesson.objectives[0]}” to judge the comparison. ${lesson.simple} Keep the other choices as similar as practical and record the observed difference; a prediction is not proof.`,
      criteria: [
        "Predict a specific difference connected to the objective.",
        "Describe a fair comparison, not an unsupported preference.",
      ],
    },
  ];
  if (lesson.beginner)
    lesson.beginner.reasoningQuestions.forEach((q, i) => {
      questions[i + 2] = { ...questions[i + 2], ...q };
    });
  return questions;
}
export function createDailyAttempt(
  question: DailyQuestion,
  lessonId: string,
  response: string,
  studyId?: string,
): DailyAttempt {
  if (!response.trim() || response.length > 5000)
    throw new Error(
      "Write an attempt of 1–5000 characters before opening feedback.",
    );
  return {
    ...(studyId ? { studyId } : {}),
    id: crypto.randomUUID(),
    lessonId,
    questionId: question.id,
    contentVersion: 1,
    prompt: question.prompt,
    model: question.model,
    criteria: [...question.criteria],
    response: response.trim(),
    created: new Date().toISOString(),
    basis: "ungraded-practice",
  };
}
export function validateDailyLearning(
  value: unknown,
): asserts value is DailyLearning | undefined {
  if (value === undefined) return;
  const d = value as DailyLearning;
  if (
    !d ||
    d.version !== 1 ||
    !Array.isArray(d.attempts) ||
    d.attempts.length > 10000
  )
    throw new Error("Invalid daily practice history");
  const ids = new Set<string>();
  for (const a of d.attempts) {
    if (
      !a ||
      (a.studyId !== undefined &&
        (typeof a.studyId !== "string" ||
          !a.studyId.trim() ||
          a.studyId.length > 200)) ||
      a.contentVersion !== 1 ||
      a.basis !== "ungraded-practice" ||
      ![
        "recall",
        "vocabulary",
        "explanation",
        "application",
        "comparison",
      ].includes(a.questionId) ||
      !Array.isArray(a.criteria) ||
      a.criteria.length !== 2 ||
      ![a.id, a.lessonId, a.prompt, a.model, a.response, ...a.criteria].every(
        (v) =>
          typeof v === "string" && v.trim().length > 0 && v.length <= 10000,
      ) ||
      a.response.length > 5000 ||
      typeof a.created !== "string" ||
      !Number.isFinite(Date.parse(a.created)) ||
      ids.has(a.id)
    )
      throw new Error("Invalid daily practice attempt");
    ids.add(a.id);
  }
}
export function validateDailyTransition(
  before: DailyLearning | undefined,
  after: DailyLearning | undefined,
) {
  validateDailyLearning(after);
  const previous = before?.attempts ?? [];
  const next = after?.attempts ?? [];
  if (
    next.length < previous.length ||
    previous.some((a, i) => JSON.stringify(a) !== JSON.stringify(next[i]))
  )
    throw new Error(
      "Daily practice history is append-only. Submit a revision instead.",
    );
}
