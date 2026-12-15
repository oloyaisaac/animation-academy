import { rateBrainQuestion } from "../src/lib/brain-scheduling";
import { test } from "node:test";
import assert from "node:assert/strict";
import { lessons } from "../src/lib/curriculum";
import { saveRecord } from "../src/lib/studio";
import {
  exerciseBriefs,
  scenarioBrief,
  sharedBrief,
  weeklyBrief,
  emptyLearningSystem,
  submitWork,
  reviewWork,
  workStatus,
  revisionTargets,
  validateLearningSystem,
  validateLearningTransition,
} from "../src/lib/learning-system";
import {
  buildBrainSession,
  brainModes,
  validateBrain,
  validateBrainTransition,
} from "../src/lib/brain";

test("all stable lessons receive five progressive exercises totalling35min and distinct scenario/shared/weekly briefs", () => {
  for (const l of lessons) {
    const five = exerciseBriefs(l);
    assert.equal(five.length, 5);
    assert.equal(new Set(five.map((b) => b.target)).size, 5);
    assert.equal(
      five.reduce((n, b) => n + b.minutes, 0),
      35,
    );
    for (const b of [
      ...five,
      scenarioBrief(l),
      sharedBrief(l),
      weeklyBrief(l, lessons),
    ]) {
      assert.equal(b.criteria.length, 3);
      assert.ok(b.prompt.length > 80);
      assert.ok(!b.prompt.includes("undefined"));
    }
    assert.notEqual(scenarioBrief(l).prompt, sharedBrief(l).prompt);
  }
});
test("practical submission requires owned evidence, rubric observations, append-only revisions and never grants mastery", () => {
  const l = lessons[0];
  const d = emptyLearningSystem();
  const evidence = saveRecord(undefined, {
    kind: "workspace",
    title: "Frame study",
    owner: "adult",
    status: "Draft",
  });
  const brief = exerciseBriefs(l)[0];
  assert.throws(() =>
    submitWork(brief, l.id, "too short", evidence, 2, "adult"),
  );
  assert.throws(() =>
    submitWork(
      brief,
      l.id,
      "I compared the frame positions and labelled a specific difference.",
      evidence,
      2,
      "young",
    ),
  );
  assert.throws(() =>
    submitWork(
      scenarioBrief(l),
      l.id,
      "I independently diagnose this output and describe a check.",
      evidence,
      2,
      "young",
    ),
  );
  const s = submitWork(
    brief,
    l.id,
    "I compared the frame positions and labelled a specific difference.",
    evidence,
    2,
    "adult",
  );
  d.submissions.push(s);
  assert.equal(workStatus(s, []), "submitted");
  assert.throws(() => reviewWork(s, [2, 2, 2], ["", "", ""], "Me"));
  const r = reviewWork(
    s,
    [0, 1, 2],
    [
      "No frame labels visible",
      "Partial observation saved",
      "Output is inspectable",
    ],
    "Partner",
  );
  d.reviews.push(r);
  assert.equal(workStatus(s, d.reviews), "needs-improvement");
  assert.equal(revisionTargets(d).length, 1);
  validateLearningSystem(d, "adult");
  validateLearningTransition(undefined, d, "adult", [evidence]);
  assert.throws(() =>
    validateLearningTransition(d, emptyLearningSystem(), "adult", [evidence]),
  );
  assert.throws(() => validateLearningTransition(undefined, d, "adult", []));
  assert.equal("mastered" in s, false);
});
test("Brain handles empty/weak/recent histories truthfully and saves ten taught-only mixed questions with immutable answers", () => {
  for (const mode of brainModes)
    assert.equal(
      buildBrainSession(mode, lessons, { completed: [] }),
      undefined,
    );
  const history = { completed: [lessons[0].id] };
  const s = buildBrainSession("Mixed", lessons, history)!;
  assert.equal(s.questions.length, 10);
  assert.equal(new Set(s.questions.map((q) => q.kind)).size, 10);
  assert.ok(s.questions.every((q) => q.lessonId === lessons[0].id));
  assert.equal(buildBrainSession("Weak Areas", lessons, history), undefined);
  const b = { version: 1 as const, sessions: [s] };
  validateBrain(b);
  const draft = structuredClone(b);
  draft.sessions[0].questions[0].response = "Two seconds.";
  const answered = rateBrainQuestion(draft, s.id, s.questions[0].id, 0);
  validateBrainTransition(b, answered);
  assert.ok(
    buildBrainSession("Weak Areas", lessons, { ...history, brain: answered }),
  );
  assert.throws(() => validateBrainTransition(answered, b));
  assert.throws(() =>
    validateBrain({ version: 1, sessions: [{ ...s, questions: [] }] }),
  );
});

test("mastery needs three dates, distinct evidence versions and a reviewed transfer; completion checkboxes have no effect", async () => {
  const { competencyStatus } = await import("../src/lib/learning-system");
  const l = lessons[0];
  const d = emptyLearningSystem();
  assert.equal(competencyStatus(d, l.id), "not-started");
  const evidence = saveRecord(undefined, {
    kind: "workspace",
    title: "Frame comparison",
    owner: "adult",
    status: "Draft",
  });
  for (let i = 0; i < 3; i++) {
    const s = submitWork(
      exerciseBriefs(l)[i],
      l.id,
      "I made a versioned sample and documented the observed spacing change.",
      evidence,
      i === 2 ? 4 : 2,
      "adult",
    );
    s.created = `2026-12-${String(10 + i).padStart(2, "0")}T12:00:00Z`;
    s.evidenceVersion = i + 1;
    d.submissions.push(s);
    d.reviews.push(
      reviewWork(
        s,
        [2, 2, 2],
        [
          "Clearly labelled frames",
          "Comparison is inspectable",
          "Decision explains observation",
        ],
        "Guardian",
      ),
    );
  }
  assert.equal(competencyStatus(d, l.id), "mastered");
  d.submissions[2].level = 2;
  assert.equal(competencyStatus(d, l.id), "demonstrated");
  d.submissions[2].level = 4;
  d.submissions[2].created = d.submissions[1].created;
  assert.equal(competencyStatus(d, l.id), "demonstrated");
});
