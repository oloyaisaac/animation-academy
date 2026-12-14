import { test } from "node:test";
import assert from "node:assert/strict";
import { lessons } from "../src/lib/curriculum";
import {
  lessonLearningStatus,
  learningStates,
} from "../src/lib/learning-status";
import { saveRecord } from "../src/lib/studio";
const lesson = lessons[0];
const progress = () => ({ completed: [], answers: {} });
const work = (owner: string, status: string) =>
  saveRecord(undefined, {
    kind: "workspace",
    title: "Spacing study",
    owner,
    status,
    lesson: `Day ${lesson.day}: ${lesson.title}`,
    feedback: "The final spacing jump needs a smaller transition.",
  });
test("completion and correct answers never automatically certify competency", () => {
  const p = { completed: [lesson.id], answers: { [lesson.id]: lesson.answer } };
  const row = lessonLearningStatus(lesson, p, [], "adult");
  assert.equal(row.lessonCompleted, true);
  assert.equal(row.knowledge, "Passed");
  assert.equal(row.practice, "Not started");
  assert.equal(row.competency, "Not started");
  assert.equal(learningStates.length, 7);
});
test("practical status and improvement feedback are separate from the knowledge check", () => {
  for (const [input, expected] of [
    ["Draft", "In progress"],
    ["Submitted", "Submitted"],
    ["Reviewed", "Reviewed"],
    ["Needs revision", "Needs improvement"],
  ]) {
    const row = lessonLearningStatus(
      lesson,
      progress(),
      [work("adult", input)],
      "adult",
    );
    assert.equal(row.practice, expected);
    assert.equal(row.knowledge, "Not started");
    assert.equal(row.competency, "Not started");
  }
});
test("other learner records are hidden, shared work does not award either profile completion", () => {
  const records = [work("young", "Submitted"), work("shared", "Submitted")];
  const row = lessonLearningStatus(lesson, progress(), records, "adult");
  assert.equal(row.work.length, 1);
  assert.equal(row.shared.length, 1);
  assert.equal(row.lessonCompleted, false);
});
test("missing evidence is flagged without deleting historical completion", () => {
  const p = {
    completed: [lesson.id],
    answers: {},
    practiceEvidence: {
      [lesson.id]: {
        recordId: "missing",
        recordVersion: 1,
        recordTitle: "Old study",
        recordOwner: "adult",
        lessonId: lesson.id,
        recordedAt: "2026-12-14",
        review: "self-assessed" as const,
      },
    },
  };
  const original = structuredClone(p);
  const row = lessonLearningStatus(lesson, p, [], "adult");
  assert.equal(row.missingEvidence, true);
  assert.equal(row.lessonCompleted, true);
  assert.deepEqual(p, original);
});
