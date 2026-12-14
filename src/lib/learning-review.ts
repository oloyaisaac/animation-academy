import type { RecordData } from "./studio";

/** Household assessment only. This is never independent certification. */
export type EvidenceReview = {
  id: string;
  target: string;
  learner: "adult" | "young";
  recordId: string;
  recordVersion: number;
  recordTitle: string;
  reviewer: string;
  criteria: { text: string; passed: boolean; observation: string }[];
  outcome: "Needs improvement" | "Passed";
  feedback: string;
  nextAction: string;
  created: string;
  basis: "household-review";
};
export type ReviewInput = Omit<
  EvidenceReview,
  "id" | "created" | "basis" | "recordVersion" | "recordTitle"
>;
export function recordVersion(
  record: RecordData,
  version: number,
): Record<string, unknown> | undefined {
  return record.version === version
    ? record
    : record.history.find((h) => h.version === version)?.data;
}
export function createReview(
  input: ReviewInput,
  records: RecordData[],
  expectedVersion: number,
): EvidenceReview {
  const record = records.find((r) => r.id === input.recordId);
  if (
    !record ||
    record.kind !== "workspace" ||
    ![input.learner, "shared"].includes(String(record.owner))
  )
    throw new Error(
      "Select workspace evidence belonging to this learner or shared work.",
    );
  if (record.version !== expectedVersion)
    throw new Error("Evidence changed. Reopen and review the latest version.");
  if (!["Submitted", "Reviewed", "Needs revision"].includes(record.status))
    throw new Error("Submit the workspace evidence before review.");
  const result: EvidenceReview = {
    ...input,
    id: crypto.randomUUID(),
    created: new Date().toISOString(),
    basis: "household-review",
    recordVersion: record.version,
    recordTitle: record.title,
  };
  validateReview(result);
  return result;
}
export function validateReview(
  value: unknown,
): asserts value is EvidenceReview {
  const r = value as EvidenceReview;
  const text = (v: unknown, max = 4000) =>
    typeof v === "string" && v.trim().length > 0 && v.length <= max;
  if (
    !r ||
    !text(r.id, 100) ||
    !/^(lesson:.+|stage:\d+)$/.test(r.target) ||
    !["adult", "young"].includes(r.learner) ||
    !text(r.recordId, 100) ||
    !text(r.recordTitle, 500) ||
    !Number.isSafeInteger(r.recordVersion) ||
    r.recordVersion < 1 ||
    !text(r.reviewer, 120) ||
    !text(r.feedback) ||
    !text(r.nextAction) ||
    r.basis !== "household-review" ||
    !Number.isFinite(Date.parse(r.created)) ||
    !["Passed", "Needs improvement"].includes(r.outcome) ||
    !Array.isArray(r.criteria) ||
    r.criteria.length < 1 ||
    r.criteria.length > 30 ||
    r.criteria.some(
      (c) =>
        !c ||
        !text(c.text, 2000) ||
        typeof c.passed !== "boolean" ||
        !text(c.observation),
    )
  )
    throw new Error(
      "A household review needs named reviewer, versioned evidence, observed rubric results, feedback and next action.",
    );
  if (r.outcome === "Passed" && r.criteria.some((c) => !c.passed))
    throw new Error("Every criterion must pass before recording Passed.");
}
export function validateReviewHistory(value: unknown, learner: string) {
  if (value === undefined) return;
  if (!Array.isArray(value) || value.length > 1000)
    throw new Error("Invalid household review history");
  const ids = new Set<string>();
  for (const r of value) {
    validateReview(r);
    if (r.learner !== learner || ids.has(r.id))
      throw new Error("Review learner mismatch or duplicate review ID");
    ids.add(r.id);
  }
}
export function latestReview(reviews: EvidenceReview[], target: string) {
  // Append order is authoritative; timestamps are descriptive, not permission checks.
  return reviews.filter((r) => r.target === target).at(-1);
}
export function reviewEvidenceState(
  review: EvidenceReview,
  records: RecordData[],
) {
  const record = records.find(
    (r) =>
      r.id === review.recordId &&
      [review.learner, "shared"].includes(String(r.owner)),
  );
  if (!record || !recordVersion(record, review.recordVersion)) return "missing";
  return record.version === review.recordVersion ? "current" : "historical";
}

/** API guard for honest household review history, not a role/certification boundary. */
export function validateReviewTransition(
  previous: {
    profiles: Record<string, { evidenceReviews?: EvidenceReview[] }>;
  },
  next: {
    profiles: Record<string, { evidenceReviews?: EvidenceReview[] }>;
    records: RecordData[];
  },
) {
  for (const learner of ["adult", "young"]) {
    const before = previous.profiles[learner].evidenceReviews ?? [];
    const after = next.profiles[learner].evidenceReviews ?? [];
    validateReviewHistory(after, learner);
    if (
      after.length < before.length ||
      before.some((r, i) => JSON.stringify(r) !== JSON.stringify(after[i]))
    )
      throw new Error(
        "Existing household reviews are append-only. Add a new review instead of editing history.",
      );
    for (const review of after.slice(before.length)) {
      const record = next.records.find((r) => r.id === review.recordId);
      if (
        !record ||
        record.version !== review.recordVersion ||
        record.title !== review.recordTitle
      )
        throw new Error(
          "New reviews must reference the current saved evidence version.",
        );
      createReview(review, next.records, review.recordVersion);
    }
  }
}

export function demonstratedLessonReview(
  lesson: { id: string; day: number; title: string; criteria: string[] },
  reviews: EvidenceReview[],
  records: RecordData[],
) {
  const review = latestReview(reviews, `lesson:${lesson.id}`);
  if (
    !review ||
    review.outcome !== "Passed" ||
    reviewEvidenceState(review, records) === "missing"
  )
    return undefined;
  if (
    review.criteria.length !== lesson.criteria.length ||
    review.criteria.some((c, i) => !c.passed || c.text !== lesson.criteria[i])
  )
    return undefined;
  const record = records.find((r) => r.id === review.recordId)!;
  const version = recordVersion(record, review.recordVersion);
  if (
    !version ||
    !["Submitted", "Reviewed", "Needs revision"].includes(
      String(version.status),
    ) ||
    !(
      version.lessonId === lesson.id ||
      version.lesson === `Day ${lesson.day}: ${lesson.title}`
    )
  )
    return undefined;
  return review;
}
