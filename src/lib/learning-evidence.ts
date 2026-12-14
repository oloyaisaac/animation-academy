import type { RecordData } from "./studio";
export type PracticeEvidence = {
  recordId: string;
  recordVersion: number;
  recordTitle: string;
  recordOwner: string;
  lessonId: string;
  recordedAt: string;
  review: "self-assessed";
};
export function eligibleEvidence(
  records: RecordData[],
  learner: string,
  lessonLabel: string,
) {
  return records.filter(
    (r) =>
      r.kind === "workspace" &&
      (r.owner === learner || r.owner === "shared") &&
      r.lesson === lessonLabel &&
      r.status === "Submitted",
  );
}
export function captureEvidence(
  records: RecordData[],
  recordId: string,
  learner: string,
  lessonId: string,
  lessonLabel: string,
): PracticeEvidence {
  const record = eligibleEvidence(records, learner, lessonLabel).find(
    (r) => r.id === recordId,
  );
  if (!record)
    throw new Error(
      "Submit a workspace project for this lesson and learner, then select it as practical evidence.",
    );
  return {
    recordId: record.id,
    recordVersion: record.version,
    recordTitle: record.title,
    recordOwner: String(record.owner),
    lessonId,
    recordedAt: new Date().toISOString(),
    review: "self-assessed",
  };
}
