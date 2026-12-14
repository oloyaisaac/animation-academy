import {
  demonstratedLessonReview,
  type EvidenceReview,
} from "./learning-review";
import type { Lesson } from "./curriculum";
import type { RecordData } from "./studio";
import type { PracticeEvidence } from "./learning-evidence";
export const learningStates = [
  "Not started",
  "In progress",
  "Submitted",
  "Reviewed",
  "Passed",
  "Needs improvement",
  "Competency demonstrated",
] as const;
export type LearningStatus = (typeof learningStates)[number];
export type ProgressInput = {
  evidenceReviews?: EvidenceReview[];
  completed: string[];
  answers: Record<string, string>;
  practiceEvidence?: Record<string, PracticeEvidence>;
};
export function lessonLearningStatus(
  lesson: Lesson,
  progress: ProgressInput,
  records: RecordData[],
  learner: string,
) {
  const label = `Day ${lesson.day}: ${lesson.title}`;
  const work = records.filter(
    (r) =>
      r.kind === "workspace" &&
      (r.owner === learner || r.owner === "shared") &&
      (r.lessonId ? r.lessonId === lesson.id : r.lesson === label),
  );
  const needsImprovement = work.filter((r) => r.status === "Needs revision");
  const latest = [...work].sort((a, b) =>
    String(b.updated).localeCompare(String(a.updated)),
  )[0];
  const status = (r: RecordData | undefined): LearningStatus =>
    !r
      ? "Not started"
      : r.status === "Needs revision"
        ? "Needs improvement"
        : r.status === "Reviewed"
          ? "Reviewed"
          : r.status === "Submitted"
            ? "Submitted"
            : "In progress";
  const answer = progress.answers[lesson.id]?.trim();
  const knowledge: LearningStatus = !answer
    ? "Not started"
    : answer.toLowerCase() === lesson.answer.trim().toLowerCase()
      ? "Passed"
      : "Needs improvement";
  const evidence = progress.practiceEvidence?.[lesson.id];
  const source = evidence
    ? work.find((r) => r.id === evidence.recordId)
    : undefined;
  const linkedVersionExists =
    !!source &&
    !!evidence &&
    (source.version === evidence.recordVersion ||
      source.history.some((v) => v.version === evidence.recordVersion));
  const demonstrated =
    knowledge === "Passed"
      ? demonstratedLessonReview(
          lesson,
          (progress.evidenceReviews ?? []).filter((r) => r.learner === learner),
          records,
        )
      : undefined;
  return {
    demonstrated,
    lessonId: lesson.id,
    knowledge,
    practice: status(latest),
    lessonCompleted: progress.completed.includes(lesson.id),
    work,
    shared: work.filter((r) => r.owner === "shared"),
    needsImprovement,
    evidence: linkedVersionExists ? evidence : undefined,
    missingEvidence: !!evidence && !linkedVersionExists,
    competency: (demonstrated
      ? "Competency demonstrated"
      : "Not started") as LearningStatus,
  };
}
