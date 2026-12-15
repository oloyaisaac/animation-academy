import { test } from "node:test";
import assert from "node:assert/strict";
import { storyStudies, storyEvidenceNotes } from "../src/lib/story-lab";
import { lessons } from "../src/lib/curriculum";
test("advanced story supplements preserve lesson identities and require original complete evidence", () => {
  assert.equal(storyStudies.length, 4);
  assert.equal(new Set(storyStudies.map((s) => s.id)).size, 4);
  for (const s of storyStudies) {
    assert.ok(lessons.some((l) => l.id === s.lessonId));
    assert.ok(s.teach.length > 500);
    assert.notEqual(s.adult, s.young);
    assert.equal(s.criteria.length, 3);
    assert.ok(s.question && s.answer);
    const notes = storyEvidenceNotes(s);
    assert.ok(notes.includes(s.adult));
    assert.ok(notes.includes("MY ORIGINAL WORK"));
  }
  assert.equal(lessons.length, 30);
  assert.match(
    storyStudies.find((s) => s.id === "pilot-draft")!.example,
    /Teaching excerpt only/,
  );
});
