import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { authoredCatalog } from "../src/lib/curriculum/authored";
import {
  decodePublishedSnapshot,
  validateCatalog,
  type PublishedSnapshot,
} from "../src/lib/curriculum/catalog";
import { draftSQL } from "../src/lib/curriculum/editorial";
function snapshot(): PublishedSnapshot {
  const c = authoredCatalog();
  return {
    stages: c.stages.map((s, i) => ({
      id: s.id,
      title: s.title,
      position: i + 1,
      content: s,
    })),
    lessons: c.order.map((id, i) => {
      const l = c.lessons.find((l) => l.id === id)!;
      return {
        id,
        stage_id: l.stage,
        title: l.title,
        position: i + 1,
        revision: 1,
        prerequisite_ids: c.prerequisites[id],
        content: l,
      };
    }),
  };
}
test("all 30 lesson contents and twelve stages round-trip through published database representation", () => {
  const c = authoredCatalog();
  const result = decodePublishedSnapshot(snapshot());
  assert.deepEqual(result.stages, c.stages);
  for (const l of c.lessons)
    assert.deepEqual(
      result.lessons.find((row) => row.id === l.id),
      l,
    );
  assert.deepEqual(result.order, c.order);
  assert.deepEqual(result.prerequisites, c.prerequisites);
  assert.deepEqual(
    JSON.parse(readFileSync("content/curriculum-v1.json", "utf8")),
    {
      ...c,
      lessons: c.lessons.map(({ beginner: _pack, ...legacy }) => legacy),
    },
  );
});
test("database identity, content, URL, visual, revision and prerequisite/order checks fail closed", () => {
  for (const mutate of [
    (s: PublishedSnapshot) => {
      s.lessons[0].content.id = "draft-injected";
    },
    (s: PublishedSnapshot) => {
      s.lessons[0].content.reading = "javascript:alert(1)";
    },
    (s: PublishedSnapshot) => {
      s.lessons[0].content.steps = [];
    },
    (s: PublishedSnapshot) => {
      s.lessons[1].position = s.lessons[0].position;
    },
    (s: PublishedSnapshot) => {
      s.lessons[0].prerequisite_ids = ["missing"];
    },
    (s: PublishedSnapshot) => {
      s.lessons[0].prerequisite_ids = ["day-2"];
    },
    (s: PublishedSnapshot) => {
      s.lessons[0].revision = 0;
    },
    (s: PublishedSnapshot) => {
      s.stages[0].content.id = 99;
    },
  ]) {
    const s = snapshot();
    mutate(s);
    assert.throws(() => decodePublishedSnapshot(s));
  }
  const empty = decodePublishedSnapshot({ stages: [], lessons: [] });
  assert.equal(empty.lessons.length, 0);
  validateCatalog(empty);
});
test("published ordering controls next links, not a stale serialized next field", () => {
  const s = snapshot();
  s.lessons[0].content.next = "draft-secret";
  assert.equal(decodePublishedSnapshot(s).lessons[0].next, "day-2");
});
test("trusted draft/edit/publish SQL is validated, version-aware and non-destructive", () => {
  const c = authoredCatalog();
  const original = structuredClone(c);
  const l = structuredClone(c.lessons[0]);
  l.simple += " Director's revised example.";
  const sql = draftSQL(c, l, {
    position: 1,
    prerequisites: [],
    expectedLatest: 1,
  });
  assert.match(sql, /save_curriculum_draft/);
  assert.match(sql, /Director''s/);
  assert.doesNotMatch(sql, /select public.publish_curriculum_revision/);
  assert.deepEqual(c, original);
  assert.match(
    draftSQL(c, l, {
      position: 1,
      prerequisites: [],
      expectedLatest: 1,
      publish: true,
    }),
    /publish_curriculum_revision\('day-1',2,1\)/,
  );
  assert.throws(() =>
    draftSQL(
      c,
      { ...l, day: 900 },
      { position: 1, prerequisites: [], expectedLatest: 1 },
    ),
  );
  assert.throws(() =>
    draftSQL(c, l, {
      position: 1,
      prerequisites: ["day-2"],
      expectedLatest: 1,
    }),
  );
  assert.throws(() =>
    draftSQL(c, l, { position: 2, prerequisites: [], expectedLatest: 1 }),
  );
  const last = c.lessons.find((l) => l.id === "day-24")!;
  const added = {
    ...structuredClone(last),
    id: "new-production-study",
    day: 31,
    title: "New production study",
    next: null,
  };
  assert.match(
    draftSQL(c, added, {
      position: 31,
      prerequisites: ["day-24"],
      expectedLatest: 0,
      publish: true,
    }),
    /new-production-study/,
  );
  assert.deepEqual(c, original);
});
