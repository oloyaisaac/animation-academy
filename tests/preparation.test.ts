import { test } from "node:test";
import assert from "node:assert/strict";
import {
  preparationLessons,
  preparationProgress,
  validatePreparation,
} from "../src/lib/preparation";
import {
  validateState,
  mergeProgress,
  type LearnerProgress,
} from "../src/lib/cloud/model";
test("preparation teaches eight practical foundations with differentiated tasks and evidence, not headings", () => {
  assert.equal(preparationLessons.length, 8);
  assert.equal(new Set(preparationLessons.map((l) => l.id)).size, 8);
  for (const l of preparationLessons) {
    assert.ok(l.teaching.length > 250);
    assert.equal(l.steps.length, 3);
    assert.notEqual(String(l.adult), String(l.young));
    assert.ok(l.evidence.length > 30);
    assert.ok(l.check.length > 30);
  }
});
test("preparation validates optional historical state and never counts unknown or duplicate checklist items", () => {
  validatePreparation(undefined);
  const p = {
    checked: ["files"],
    notes: "A restored copy reopened.",
    route: "paper" as const,
  };
  validatePreparation(p);
  assert.equal(preparationProgress(p), 1);
  assert.throws(() => validatePreparation({ ...p, checked: ["invented"] }));
  assert.throws(() =>
    validatePreparation({ ...p, checked: ["files", "files"] }),
  );
  assert.throws(() => validatePreparation({ ...p, notes: "x".repeat(12001) }));
});
test("cloud import preserves preparation as real learner work without completing animation lessons", () => {
  const empty = (): LearnerProgress => ({
    completed: [],
    minutes: 0,
    answers: {},
    reflections: {},
    dates: [],
  });
  const adult = {
    ...empty(),
    preparation: {
      checked: ["files"],
      notes: "Restore test complete",
      route: "paper" as const,
    },
  };
  const state = {
    records: [],
    profiles: { adult, young: empty() },
    learner: "adult",
    theme: "dark",
  };
  validateState(state);
  assert.deepEqual(mergeProgress(adult, empty()), adult);
  assert.throws(() =>
    mergeProgress(adult, {
      ...empty(),
      preparation: {
        checked: ["backup"],
        notes: "Different device work",
        route: "paper",
      },
    }),
  );
  assert.deepEqual(adult.completed, []);
});

test("preparation session matches the established120-minute study schedule", async () => {
  const { schedule } = await import("../src/lib/curriculum");
  const routine = preparationLessons.find((l) => l.id === "routine")!;
  const minutes = (routine.steps[0].split(":")[0].match(/\d+/g) ?? []).map(
    Number,
  );
  assert.deepEqual(
    minutes,
    schedule.map((s) => s.minutes),
  );
  assert.equal(
    minutes.reduce((a, b) => a + b, 0),
    120,
  );
});
