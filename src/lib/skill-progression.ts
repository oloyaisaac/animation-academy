import type { EvidenceReview } from "./learning-review";
import type { Lesson } from "./curriculum";

/**
 * Rubric progression derived from saved household reviews.
 *
 * This is a *reading* of evidence that already exists. It never awards mastery,
 * never invents a score and never compares learners. A review is household
 * self-assessment: it records what an adult or partner observed about one saved
 * version of one piece of work.
 */
export type ProgressionRow = {
  lessonId: string;
  day: number;
  title: string;
  stage: number;
  reviews: number;
  latest: EvidenceReview | null;
  latestOutcome: "Passed" | "Needs improvement" | "No review yet";
  versions: number[];
  passedCriteria: number;
  totalCriteria: number;
  repeatedFailures: string[];
  nextAction: string;
};
export type CriterionFailure = { text: string; failed: number; seen: number };
export type StageProgress = {
  stage: number;
  reviewed: number;
  total: number;
  passed: number;
};
export type SkillProgression = {
  reviews: number;
  lessonsReviewed: number;
  lessonsAvailable: number;
  criteriaObserved: number;
  fullPassReviews: number;
  passRate: number | null;
  rows: ProgressionRow[];
  failures: CriterionFailure[];
  stages: StageProgress[];
  chronological: { created: string; lessonId: string; outcome: string; passed: number; total: number }[];
};

const outcome = (review: EvidenceReview) => review.outcome;

export function skillProgression(
  lessons: Lesson[],
  reviews: EvidenceReview[],
  learner: string,
): SkillProgression {
  const mine = reviews
    .filter((review) => review.learner === learner)
    .sort((a, b) => a.created.localeCompare(b.created));
  const byLesson = new Map<string, EvidenceReview[]>();
  for (const review of mine) {
    const id = review.target.startsWith("lesson:")
      ? review.target.slice("lesson:".length)
      : null;
    if (!id) continue;
    const list = byLesson.get(id) ?? [];
    list.push(review);
    byLesson.set(id, list);
  }

  const rows: ProgressionRow[] = lessons
    .map((lesson) => {
      const history = (byLesson.get(lesson.id) ?? []).slice().sort((a, b) =>
        a.created.localeCompare(b.created),
      );
      const latest = history.at(-1) ?? null;
      const failures = new Map<string, number>();
      for (const review of history)
        for (const criterion of review.criteria) {
          if (!criterion.passed)
            failures.set(
              criterion.text,
              (failures.get(criterion.text) ?? 0) + 1,
            );
        }
      const repeated = [...failures.entries()]
        .filter(([, count]) => count > 1)
        .sort((a, b) => b[1] - a[1])
        .map(([text]) => text);
      return {
        lessonId: lesson.id,
        day: lesson.day,
        title: lesson.title,
        stage: lesson.stage,
        reviews: history.length,
        latest,
        latestOutcome: latest ? outcome(latest) : "No review yet",
        versions: [...new Set(history.map((review) => review.recordVersion))],
        passedCriteria: latest
          ? latest.criteria.filter((criterion) => criterion.passed).length
          : 0,
        totalCriteria: latest ? latest.criteria.length : lesson.criteria.length,
        repeatedFailures: repeated,
        nextAction:
          latest && latest.outcome === "Needs improvement"
            ? latest.nextAction
            : "",
      } satisfies ProgressionRow;
    })
    .filter((row) => row.reviews > 0)
    .sort((a, b) => a.day - b.day);

  const failureCounts = new Map<string, CriterionFailure>();
  for (const review of mine)
    for (const criterion of review.criteria) {
      const entry =
        failureCounts.get(criterion.text) ??
        ({ text: criterion.text, failed: 0, seen: 0 } satisfies CriterionFailure);
      entry.seen += 1;
      if (!criterion.passed) entry.failed += 1;
      failureCounts.set(criterion.text, entry);
    }

  const stages: StageProgress[] = [...new Set(lessons.map((l) => l.stage))]
    .sort((a, b) => a - b)
    .map((stage) => {
      const stageLessons = lessons.filter((lesson) => lesson.stage === stage);
      const stageRows = rows.filter((row) => row.stage === stage);
      return {
        stage,
        reviewed: stageRows.length,
        total: stageLessons.length,
        passed: stageRows.filter((row) => row.latestOutcome === "Passed").length,
      };
    });

  const criteriaObserved = mine.reduce(
    (total, review) => total + review.criteria.length,
    0,
  );
  const fullPassReviews = mine.filter(
    (review) =>
      outcome(review) === "Passed" &&
      review.criteria.every((criterion) => criterion.passed),
  ).length;

  return {
    reviews: mine.length,
    lessonsReviewed: rows.length,
    lessonsAvailable: lessons.length,
    criteriaObserved,
    fullPassReviews,
    passRate: mine.length
      ? Math.round((fullPassReviews / mine.length) * 100)
      : null,
    rows,
    failures: [...failureCounts.values()].sort((a, b) => b.failed - a.failed),
    stages,
    chronological: mine.map((review) => ({
      created: review.created,
      lessonId: review.target.replace("lesson:", ""),
      outcome: review.outcome,
      passed: review.criteria.filter((criterion) => criterion.passed).length,
      total: review.criteria.length,
    })),
  };
}
