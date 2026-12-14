import { test } from "node:test";
import assert from "node:assert/strict";
import { lessons } from "../src/lib/curriculum";
import {
  buildGlossary,
  glossaryCategories,
  termId,
  validateGlossaryBookmarks,
} from "../src/lib/glossary";
import { validateState } from "../src/lib/cloud/model";
test("original glossary definitions and all lesson associations survive additive expansion", () => {
  const original = structuredClone(lessons);
  const entries = buildGlossary(lessons);
  const ids = new Set(entries.map((e) => e.id));
  assert.equal(ids.size, entries.length);
  for (const lesson of lessons)
    for (const term of lesson.terms) {
      const e = entries.find((e) => e.id === termId(term.term))!;
      assert.ok(e);
      assert.ok(
        e.senses.some(
          (s) =>
            s.definition === term.definition && s.lessonIds.includes(lesson.id),
        ),
      );
      assert.ok(e.lessonIds.includes(lesson.id));
    }
  assert.deepEqual(lessons, original);
  for (const entry of entries) {
    assert.ok(entry.detail);
    assert.ok(entry.example);
    for (const id of entry.related) assert.ok(ids.has(id));
    for (const id of entry.lessonIds)
      assert.ok(lessons.some((l) => l.id === id));
  }
});
test("all current entries have original term-specific detail and examples across eighteen categories", () => {
  const entries = buildGlossary(lessons);
  assert.equal(glossaryCategories.length, 18);
  for (const category of glossaryCategories)
    assert.ok(
      entries.some(
        (e) =>
          e.category === category &&
          e.authoredDetail &&
          e.detail.length > 150 &&
          e.example.length > 50,
      ),
    );
  assert.ok(
    entries.every(
      (e) =>
        e.authoredDetail &&
        e.detail.length > 150 &&
        e.example.length > 50 &&
        e.related.length > 0,
    ),
  );
});
test("published catalog changes affect glossary links and bookmarks never change completion", () => {
  const changed = lessons.map((l, i) =>
    i === 0 ? { ...l, title: "Published replacement title" } : l,
  );
  const entries = buildGlossary(changed);
  assert.ok(
    entries
      .find((e) => e.term === "Exposure")
      ?.lessonIds.includes(changed[0].id),
  );
  validateGlossaryBookmarks(undefined);
  validateGlossaryBookmarks(["term:exposure"]);
  assert.throws(() =>
    validateGlossaryBookmarks(["term:exposure", "term:exposure"]),
  );
  assert.throws(() => validateGlossaryBookmarks(["bad"]));
  const p = () => ({
    completed: [],
    minutes: 0,
    answers: {},
    reflections: {},
    dates: [],
  });
  const state = {
    records: [],
    profiles: {
      adult: { ...p(), glossaryBookmarks: ["term:exposure"] },
      young: p(),
    },
    learner: "adult",
    theme: "dark",
  };
  validateState(state);
  assert.deepEqual(state.profiles.adult.completed, []);
});

test("category names exactly match the renewed Task04 acceptance taxonomy", () => {
  assert.deepEqual(
    [...glossaryCategories],
    [
      "Animation fundamentals",
      "Movement and physics",
      "Character design",
      "Storytelling",
      "Storyboarding",
      "Cinematography",
      "Background art",
      "AI prompting",
      "Image generation",
      "Video generation",
      "Character acting",
      "Audio",
      "Lip-sync",
      "Editing",
      "2D animation",
      "3D animation",
      "Production",
      "Film business",
    ],
  );
  const entries = buildGlossary(lessons);
  assert.equal(entries.length, 108);
  assert.equal(entries.find((e) => e.term === "Exposure")?.id, "term:exposure");
});
