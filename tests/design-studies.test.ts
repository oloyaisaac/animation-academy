import { test } from "node:test";
import assert from "node:assert/strict";
import {
  designStudies,
  designStudyNotes,
  timingSummary,
} from "../src/lib/design-studies";
import { lessons } from "../src/lib/curriculum";
test("tasks 07–30 retain substantial differentiated studies linked to preserved lessons", () => {
  assert.equal(new Set(designStudies.map((s) => s.id)).size, 46);
  for (const task of [
    7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27,
    28, 29, 30,
  ])
    assert.equal(designStudies.filter((s) => s.task === task).length, 2);
  for (const s of designStudies) {
    assert.ok(lessons.some((l) => l.id === s.lessonId));
    assert.ok(s.teach.length > 650);
    assert.ok(s.example.length > 200);
    assert.notEqual(s.adult, s.young);
    assert.ok(s.shared && s.answer && s.question);
    assert.equal(s.criteria.length, 3);
    assert.ok(designStudyNotes(s).includes(s.deliverable));
    assert.ok(designStudyNotes(s).includes("REMAINING GAPS"));
  }
  assert.equal(lessons.length, 30);
});
test("timing workbench sums exact frames with declared time base and rejects misleading input", () => {
  assert.deepEqual(timingSummary([{ id: "A", frames: 36 }], 12), {
    frames: 36,
    seconds: 3,
    inShortRange: false,
  });
  assert.equal(
    timingSummary(
      [
        { id: "A", frames: 360 },
        { id: "B", frames: 120 },
      ],
      12,
    ).seconds,
    40,
  );
  for (const fps of [0, -1, 12.5, NaN, 121])
    assert.throws(() => timingSummary([{ id: "A", frames: 12 }], fps));
  for (const shots of [
    [],
    [{ id: "", frames: 12 }],
    [{ id: "A", frames: 0 }],
    [{ id: "A", frames: 1.5 }],
    [{ id: "A", frames: Infinity }],
    [
      { id: "A", frames: 12 },
      { id: " A ", frames: 12 },
    ],
  ])
    assert.throws(() => timingSummary(shots, 12));
});
