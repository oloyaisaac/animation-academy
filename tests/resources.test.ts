import { test } from "node:test";
import assert from "node:assert/strict";
import { lessons, videos } from "../src/lib/curriculum";
import {
  learningResources,
  resourcesForLessons,
  validateResourceBookmarks,
} from "../src/lib/resources";
import {
  validateState,
  mergeProgress,
  type LearnerProgress,
} from "../src/lib/cloud/model";
test("verified documentation records have source metadata, actual lesson links and differentiated practical study", () => {
  assert.equal(learningResources.length, 7);
  assert.equal(new Set(learningResources.map((r) => r.id)).size, 7);
  assert.equal(new Set(learningResources.map((r) => r.url)).size, 7);
  for (const r of learningResources) {
    assert.equal(new URL(r.url).protocol, "https:");
    assert.ok(r.title && r.creator && r.purpose && r.verified === "2026-12-14");
    assert.ok(r.scope.length > 60);
    assert.ok(r.observe.length > 80);
    assert.notEqual(r.adult, r.young);
    assert.ok(r.question && r.answer);
    assert.ok(r.lessonIds.length > 0);
    for (const id of r.lessonIds) assert.ok(lessons.some((l) => l.id === id));
  }
  assert.equal(videos.filter((v) => v.id === "uDqjIdI4bF4").length, 1);
});
test("reader only links lessons in the supplied published catalog", () => {
  const original = structuredClone(lessons);
  const subset = resourcesForLessons(lessons.filter((l) => l.id === "day-22"));
  for (const r of subset) assert.ok(r.lessonIds.every((id) => id === "day-22"));
  assert.deepEqual(lessons, original);
});
test("saved documentation survives progress validation/import without awarding completion", () => {
  const empty = (): LearnerProgress => ({
    completed: [],
    answers: {},
    reflections: {},
    minutes: 0,
    dates: [],
  });
  const adult = { ...empty(), resourceBookmarks: ["kdenlive-quick-start"] };
  validateResourceBookmarks(undefined);
  validateResourceBookmarks(adult.resourceBookmarks);
  assert.throws(() => validateResourceBookmarks(["x", "x"]));
  assert.throws(() => validateResourceBookmarks([123]));
  const state = {
    records: [],
    profiles: { adult, young: empty() },
    learner: "adult",
    theme: "dark",
  };
  validateState(state);
  assert.deepEqual(mergeProgress(adult, empty()), adult);
  assert.deepEqual(adult.completed, []);
});
