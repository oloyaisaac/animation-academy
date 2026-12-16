import content from "../../../content/beginner-lessons-01.json";

export type BeginnerConcept = {
  title: string;
  definition: string;
  plain: string;
  purpose: string;
  mechanics: string;
  example: string;
  practice: string;
  mistake: string;
  success: string;
};
export type BeginnerExercise = {
  title: string;
  prompt: string;
  output: string;
  minutes: number;
  materials: string[];
  steps: string[];
  mistakes: string[];
  criteria: string[];
  model: string;
};
export type BeginnerLesson = {
  format: 1;
  revision: number;
  introduction: string[];
  prerequisites: string;
  objectives: string[];
  concepts: BeginnerConcept[];
  demonstration: {
    title: string;
    tool: string;
    materials: string[];
    steps: string[];
    expected: string;
    troubleshooting: string[];
  };
  worked: { title: string; poor: string; improved: string; why: string }[];
  vocabulary: { term: string; definition: string; example: string }[];
  videos: {
    id: string;
    title: string;
    creator: string;
    duration: string;
    url: string;
    verified: string;
    scope: string;
    observe: string;
    task: string;
    caution: string;
  }[];
  exercises: BeginnerExercise[];
  scenario: {
    title: string;
    prompt: string;
    output: string;
    steps: string[];
    criteria: string[];
    model: string;
  };
  shared: {
    title: string;
    prompt: string;
    output: string;
    steps: string[];
    criteria: string[];
    model: string;
  };
  reasoningQuestions: { prompt: string; model: string; criteria: string[] }[];
  revisionGuide: string[];
  project?: {
    title: string;
    prompt: string;
    output: string;
    steps: string[];
    criteria: string[];
    model: string;
  };
};
const text = (s: unknown): s is string =>
  typeof s === "string" && s.trim().length > 0 && s.length <= 16000;
const list = (v: unknown, min = 1): v is string[] =>
  Array.isArray(v) && v.length >= min && v.every(text);
/** Structural editorial validation, not a substitute for human teaching/video review. */
export function validateBeginner(
  value: unknown,
): asserts value is BeginnerLesson {
  const b = value as BeginnerLesson;
  const brief = (v: BeginnerLesson["scenario"]) =>
    v &&
    [v.title, v.prompt, v.output, v.model].every(text) &&
    list(v.steps, 3) &&
    list(v.criteria, 3) &&
    v.criteria.length === 3;
  if (
    !b ||
    b.format !== 1 ||
    !Number.isSafeInteger(b.revision) ||
    b.revision < 1 ||
    !list(b.introduction, 3) ||
    !text(b.prerequisites) ||
    !list(b.objectives, 3) ||
    !Array.isArray(b.concepts) ||
    b.concepts.length < 3 ||
    b.concepts.some(
      (c) =>
        !c ||
        ![
          c.title,
          c.definition,
          c.plain,
          c.purpose,
          c.mechanics,
          c.example,
          c.practice,
          c.mistake,
          c.success,
        ].every(text),
    ) ||
    !b.demonstration ||
    ![
      b.demonstration.title,
      b.demonstration.tool,
      b.demonstration.expected,
    ].every(text) ||
    !list(b.demonstration.materials, 2) ||
    !list(b.demonstration.steps, 6) ||
    !list(b.demonstration.troubleshooting, 2) ||
    !Array.isArray(b.worked) ||
    !b.worked.length ||
    b.worked.some(
      (w) => !w || ![w.title, w.poor, w.improved, w.why].every(text),
    ) ||
    !Array.isArray(b.vocabulary) ||
    b.vocabulary.length < 5 ||
    b.vocabulary.some(
      (v) => !v || ![v.term, v.definition, v.example].every(text),
    ) ||
    !Array.isArray(b.videos) ||
    b.videos.length < 2 ||
    new Set(b.videos.map((v) => v.id)).size !== b.videos.length ||
    b.videos.some(
      (v) =>
        !v ||
        !/^[A-Za-z0-9_-]{11}$/.test(v.id) ||
        v.url !== `https://www.youtube.com/watch?v=${v.id}` ||
        ![
          v.title,
          v.creator,
          v.duration,
          v.scope,
          v.observe,
          v.task,
          v.caution,
        ].every(text) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(v.verified),
    ) ||
    !Array.isArray(b.exercises) ||
    b.exercises.length !== 5 ||
    b.exercises.some(
      (e) =>
        !brief(e) ||
        !list(e.materials, 2) ||
        !list(e.mistakes, 1) ||
        !Number.isSafeInteger(e.minutes) ||
        e.minutes < 1,
    ) ||
    b.exercises.reduce((sum, e) => sum + e.minutes, 0) !== 35 ||
    !brief(b.scenario) ||
    !brief(b.shared) ||
    !Array.isArray(b.reasoningQuestions) ||
    b.reasoningQuestions.length !== 3 ||
    b.reasoningQuestions.some(
      (q) =>
        !q ||
        !text(q.prompt) ||
        !text(q.model) ||
        !list(q.criteria, 2) ||
        q.criteria.length !== 2,
    ) ||
    !list(b.revisionGuide, 3) ||
    (b.project !== undefined && !brief(b.project))
  )
    throw new Error("Invalid beginner teaching pack");
}
for (const value of Object.values(content)) validateBeginner(value);
export const beginnerLessons: Record<string, BeginnerLesson> =
  content as Record<string, BeginnerLesson>;
