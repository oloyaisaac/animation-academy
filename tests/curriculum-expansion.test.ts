import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  lessons,
  recommendedLessons,
  stages,
  videos,
} from "../src/lib/curriculum";
import { foundationWorkshops } from "../src/lib/foundation-workshops";
import {
  captureEvidence,
  eligibleEvidence,
} from "../src/lib/learning-evidence";
import { mergeProgress, validateState } from "../src/lib/cloud/model";
import { saveRecord } from "../src/lib/studio";
test("all original identities, stage links and day labels remain unchanged", () => {
  const original = JSON.parse(
    readFileSync("tests/fixtures/legacy-lesson-identities.json", "utf8"),
  );
  assert.deepEqual(
    lessons
      .slice(0, 24)
      .map(({ id, day, stage, title }) => ({ id, day, stage, title })),
    original,
  );
  assert.equal(stages.length, 12);
  assert.equal(lessons.length, 30);
  assert.equal(new Set(recommendedLessons.map((l) => l.id)).size, 30);
  assert.deepEqual(
    recommendedLessons.slice(0, 9).map((l) => l.id),
    ["day-1", "day-2", ...foundationWorkshops.map((l) => l.id), "day-3"],
  );
  assert.equal(recommendedLessons.at(-1)?.id, "day-24");
});
test("six workshops have complete original teaching and topic-specific assessment", () => {
  for (const w of foundationWorkshops) {
    const l = lessons.find((l) => l.id === w.id)!;
    assert.equal(l.stage, 1);
    assert.ok(l.simple.length > 200 && l.detailed.length > 650);
    assert.equal(l.steps.length, 6);
    assert.ok(l.steps.every((s) => s.length > 65));
    assert.equal(l.criteria.length, 3);
    assert.ok(l.criteria.every((s) => s.length > 50));
    assert.equal(l.objectives.length, 3);
    assert.equal(l.reflection.length, 2);
    for (const field of [
      "prerequisites",
      "adult",
      "young",
      "shared",
      "research",
      "submission",
      "reading",
      "question",
      "answer",
    ] as const)
      assert.ok(l[field]);
    assert.ok(w.example.startsWith("Original study:"));
    assert.ok(w.visual.poses.length >= 4 && w.visual.caption.length > 80);
    assert.ok(w.observe.length > 80 && w.segment.length > 10);
    assert.ok(l.terms.length >= 3);
    assert.ok(
      videos.some((v) => v.id === l.video && v.verified === "2026-12-14"),
    );
    assert.ok(l.next && lessons.some((n) => n.id === l.next));
  }
});
const label = "Day 25: Falling objects: gravity, weight and impact";
const project = (owner: string, status = "Submitted", lesson = label) =>
  saveRecord(undefined, {
    kind: "workspace",
    title: "Fall study",
    owner,
    status,
    lesson,
    notes: "Saved A/B drawings and frame observations.",
  });
test("evidence excludes draft, unrelated lesson and other learner; shared submission permitted", () => {
  const adult = project("adult"),
    young = project("young"),
    shared = project("shared");
  const records = [
    adult,
    young,
    shared,
    project("adult", "Draft"),
    project("adult", "Submitted", "Day 1: Other"),
  ];
  assert.deepEqual(
    eligibleEvidence(records, "adult", label).map((r) => r.id),
    [adult.id, shared.id],
  );
  assert.throws(() =>
    captureEvidence(records, young.id, "adult", "foundation-weight", label),
  );
  const proof = captureEvidence(
    records,
    adult.id,
    "adult",
    "foundation-weight",
    label,
  );
  assert.equal(proof.review, "self-assessed");
  assert.equal(proof.recordVersion, 1);
  assert.equal(proof.lessonId, "foundation-weight");
  assert.equal(
    captureEvidence(records, shared.id, "young", "foundation-weight", label)
      .recordOwner,
    "shared",
  );
  assert.equal(adult.version, 1);
});
test("evidence round-trips with cloud state and reviewed import without marking skills mastered", () => {
  const old = {
    completed: ["day-1", "day-2"],
    minutes: 120,
    answers: { "day-1": "2 seconds" },
    reflections: { "day-1": "My spacing improved." },
    dates: ["2026-12-14"],
  };
  const record = project("adult");
  const proof = captureEvidence(
    [record],
    record.id,
    "adult",
    "foundation-weight",
    label,
  );
  const newer = { ...old, practiceEvidence: { "foundation-weight": proof } };
  const empty = {
    completed: [],
    minutes: 0,
    answers: {},
    reflections: {},
    dates: [],
  };
  const state = {
    records: [record],
    profiles: { adult: newer, young: empty },
    learner: "adult",
    theme: "dark" as const,
  };
  const restored = JSON.parse(JSON.stringify(state));
  validateState(restored);
  assert.deepEqual(restored.profiles.adult.completed, ["day-1", "day-2"]);
  assert.deepEqual(restored.profiles.young, empty);
  assert.deepEqual(mergeProgress(newer, empty), newer);
  assert.equal("mastered" in restored.profiles.adult, false);
  assert.equal(old.completed.length, 2);
});
