import { test } from "node:test";
import assert from "node:assert/strict";
import {
  stages,
  lessons,
  recommendedLessons,
  schedule,
  videos,
} from "../src/lib/curriculum";
import {
  saveRecord,
  newVersion,
  qualityChecks,
  canApproveEpisode,
  validateCompletion,
  modules,
} from "../src/lib/studio";
test("twelve stages have multiple substantial structured lessons", () => {
  assert.equal(stages.length, 12);
  for (const stage of stages) {
    assert.ok(lessons.filter((l) => l.stage === stage.id).length >= 2);
  }
  for (const l of lessons) {
    assert.ok(l.simple.length > 180);
    assert.ok(l.detailed.length > 200);
    assert.equal(l.steps.length, 6);
    assert.ok(
      l.adult && l.young && l.shared && l.submission && l.criteria.length === 3,
    );
  }
});
test("daily activity plan totals exactly 120 minutes", () =>
  assert.equal(
    schedule.reduce((s, a) => s + a.minutes, 0),
    120,
  ));
test("lesson identifiers, sequence and next links are valid", () => {
  assert.equal(new Set(lessons.map((l) => l.id)).size, lessons.length);
  lessons.forEach((l, i) => {
    assert.equal(l.day, i + 1);
    const position = recommendedLessons.findIndex((x) => x.id === l.id);
    assert.equal(l.next, recommendedLessons[position + 1]?.id || null);
  });
});
test("opening a lesson cannot satisfy completion requirements", () => {
  assert.equal(
    validateCompletion("", "2 seconds", [false, false, false]),
    false,
  );
  assert.equal(
    validateCompletion("2 seconds", "2 seconds", [true, true, false]),
    false,
  );
  assert.equal(
    validateCompletion(" 2 SECONDS ", "2 seconds", [true, true, true]),
    true,
  );
});
test("record update preserves immutable historical snapshot", () => {
  const r = saveRecord(undefined, {
    kind: "characters",
    title: "Original character",
  });
  const v = saveRecord(r, { title: "Revised character" });
  assert.equal(r.title, "Original character");
  assert.equal(v.version, 2);
  assert.equal(v.history[0].data.title, "Original character");
  assert.notEqual(v.history, r.history);
});
test("approved assets cannot be silently overwritten", () => {
  const r = saveRecord(undefined, {
    kind: "media",
    title: "Clip",
    status: "Approved",
  });
  assert.throws(() => saveRecord(r, { title: "Replacement" }), /preserved/);
  const copy = newVersion(r);
  assert.notEqual(copy.id, r.id);
  assert.equal(copy.status, "Draft");
  assert.equal(copy.parentId, r.id);
  assert.equal(r.status, "Approved");
});
test("episode cannot be approved until every quality check passes", () => {
  let ep = saveRecord(undefined, { kind: "episodes", title: "Pilot" });
  assert.equal(canApproveEpisode(ep), false);
  assert.throws(() => saveRecord(ep, { status: "Approved" }), /quality check/);
  ep = saveRecord(ep, {
    checks: Object.fromEntries(qualityChecks.map((c) => [c, true])),
  });
  assert.equal(canApproveEpisode(ep), true);
  assert.equal(saveRecord(ep, { status: "Approved" }).status, "Approved");
});
test("publishing URLs reject javascript and HTTP", () => {
  for (const url of ["javascript:alert(1)", "http://example.com", "not a url"])
    assert.throws(
      () => saveRecord(undefined, { kind: "publishing", url }),
      /HTTPS/,
    );
  assert.equal(
    saveRecord(undefined, {
      kind: "publishing",
      url: "https://example.com/video",
    }).url,
    "https://example.com/video",
  );
});
test("required Studio modules and real verified video metadata exist", () => {
  for (const id of [
    "projects",
    "series",
    "characters",
    "references",
    "episodes",
    "storyboards",
    "prompts",
    "media",
    "scenes",
    "audio",
    "assembly",
    "tasks",
    "publishing",
  ])
    assert.ok(modules.some((m) => m.id === id));
  assert.equal(videos.length, 1);
  assert.equal(videos[0].duration, "24:03");
  assert.ok(videos[0].url.includes("uDqjIdI4bF4"));
});
