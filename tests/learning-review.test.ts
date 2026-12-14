import { test } from "node:test";
import assert from "node:assert/strict";
import {
  createReview,
  validateReviewHistory,
  validateReviewTransition,
  reviewEvidenceState,
  latestReview,
} from "../src/lib/learning-review";
import { saveRecord } from "../src/lib/studio";
import { validateState, type LearnerProgress } from "../src/lib/cloud/model";
const record = () =>
  saveRecord(undefined, {
    kind: "workspace",
    title: "Bounce A/B",
    owner: "adult",
    status: "Submitted",
  });
function input(id: string) {
  return {
    target: "lesson:day-1",
    learner: "adult" as const,
    recordId: id,
    reviewer: "Household partner",
    criteria: [
      {
        text: "Clear spacing contrast",
        passed: true,
        observation: "The second version accelerates toward impact.",
      },
    ],
    outcome: "Passed" as const,
    feedback: "Contrast is visible.",
    nextAction: "Test a heavier ball.",
  };
}
const profile = (): LearnerProgress => ({
  completed: [],
  minutes: 0,
  answers: {},
  reflections: {},
  dates: [],
});
test("versioned household review needs real submitted owned evidence and all passing observations", () => {
  const r = record();
  const review = createReview(input(r.id), [r], 1);
  assert.equal(review.basis, "household-review");
  assert.equal(review.recordVersion, 1);
  assert.throws(() => createReview(input(r.id), [{ ...r, owner: "young" }], 1));
  assert.throws(() =>
    createReview(input(r.id), [{ ...r, status: "Draft" }], 1),
  );
  assert.throws(() => createReview(input(r.id), [r], 2));
  assert.throws(() => createReview({ ...input(r.id), reviewer: " " }, [r], 1));
  assert.throws(() =>
    createReview(
      {
        ...input(r.id),
        criteria: [
          { text: "Test", passed: false, observation: "Still needs work" },
        ],
      },
      [r],
      1,
    ),
  );
  assert.throws(() =>
    createReview(
      {
        ...input(r.id),
        criteria: [{ text: "Test", passed: true, observation: "" }],
      },
      [r],
      1,
    ),
  );
});
test("review history appends without editing previous results or completing lessons", () => {
  const r = record();
  const a = createReview(
    {
      ...input(r.id),
      outcome: "Needs improvement",
      criteria: [
        { text: "Spacing", passed: false, observation: "Even gaps persist" },
      ],
    },
    [r],
    1,
  );
  const b = createReview(input(r.id), [r], 1);
  const before = {
    profiles: {
      adult: { ...profile(), evidenceReviews: [a] },
      young: profile(),
    },
    records: [r],
    learner: "adult",
    theme: "dark" as const,
  };
  const after = {
    ...before,
    profiles: {
      ...before.profiles,
      adult: { ...before.profiles.adult, evidenceReviews: [a, b] },
    },
  };
  validateReviewTransition(before, after);
  validateState(after);
  assert.deepEqual(after.profiles.adult.completed, []);
  assert.equal(latestReview([a, b], a.target)?.id, b.id);
  assert.throws(() =>
    validateReviewTransition(before, {
      ...after,
      profiles: { ...after.profiles, adult: { evidenceReviews: [b] } },
    }),
  );
  assert.throws(() =>
    validateReviewTransition(before, {
      ...after,
      records: [{ ...r, version: 2 }],
    }),
  );
  assert.throws(() => validateReviewHistory([a, a], "adult"));
  assert.throws(() => validateReviewHistory([a], "young"));
});
test("historical evidence remains linked after revision and missing evidence stays visible", () => {
  const r = record();
  const review = createReview(input(r.id), [r], 1);
  const newer = saveRecord(r, { ...r, title: "Bounce improved" });
  assert.equal(reviewEvidenceState(review, [r]), "current");
  assert.equal(reviewEvidenceState(review, [newer]), "historical");
  assert.equal(reviewEvidenceState(review, []), "missing");
});
test("shared record needs an explicit review for each learner and malformed imported review is rejected", () => {
  const r = { ...record(), owner: "shared" };
  const a = createReview(input(r.id), [r], 1);
  const b = createReview({ ...input(r.id), learner: "young" }, [r], 1);
  assert.notEqual(a.id, b.id);
  assert.equal(b.learner, "young");
  assert.throws(() =>
    validateState({
      records: [r],
      learner: "adult",
      theme: "dark",
      profiles: {
        adult: {
          ...profile(),
          evidenceReviews: [{ ...a, basis: "certified" }],
        },
        young: profile(),
      },
    }),
  );
});

test("competency requires a correct self-check and full matching rubric review; latest improvement supersedes pass", async () => {
  const { lessons } = await import("../src/lib/curriculum");
  const { lessonLearningStatus } = await import("../src/lib/learning-status");
  const lesson = lessons[0];
  const r = { ...record(), lessonId: lesson.id };
  const review = createReview(
    {
      ...input(r.id),
      target: `lesson:${lesson.id}`,
      criteria: lesson.criteria.map((text) => ({
        text,
        passed: true,
        observation:
          "Observed this in the original flipbook and revised version.",
      })),
    },
    [r],
    1,
  );
  const p = {
    ...profile(),
    answers: { [lesson.id]: lesson.answer },
    evidenceReviews: [review],
  };
  assert.equal(
    lessonLearningStatus(lesson, p, [r], "adult").competency,
    "Competency demonstrated",
  );
  assert.equal(
    lessonLearningStatus(lesson, { ...p, answers: {} }, [r], "adult")
      .competency,
    "Not started",
  );
  assert.equal(
    lessonLearningStatus(lesson, p, [], "adult").competency,
    "Not started",
  );
  assert.equal(
    lessonLearningStatus(lesson, p, [{ ...r, owner: "young" }], "adult")
      .competency,
    "Not started",
  );
  assert.equal(
    lessonLearningStatus(
      { ...lesson, criteria: ["Changed rubric"] },
      p,
      [r],
      "adult",
    ).competency,
    "Not started",
  );
  const improvement = {
    ...review,
    id: crypto.randomUUID(),
    outcome: "Needs improvement" as const,
  };
  assert.equal(
    lessonLearningStatus(
      lesson,
      { ...p, evidenceReviews: [review, improvement] },
      [r],
      "adult",
    ).competency,
    "Not started",
  );
  assert.deepEqual(p.completed, []);
});
