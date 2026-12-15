import { test } from "node:test";
import assert from "node:assert/strict";
import {
  promptLessons,
  promptTemplates,
  searchPromptTemplates,
} from "../src/lib/prompt-centre";
import { lessons } from "../src/lib/curriculum";
test("prompt centre teaches controls honestly and reuses actual Studio categories", () => {
  assert.equal(promptLessons.length, 3);
  for (const l of promptLessons) {
    assert.ok(l.text.length > 650);
    assert.notEqual(l.adult, l.young);
    assert.ok(l.shared);
  }
  assert.equal(promptTemplates.length, 7);
  for (const t of promptTemplates) {
    assert.ok(lessons.some((l) => l.id === t.lessonId));
    assert.ok(t.template.includes("["));
    assert.ok(t.checks.length > 80);
  }
  assert.equal(searchPromptTemplates("", "All").length, 7);
  assert.equal(searchPromptTemplates("hinge", "All")[0].id, "image-prop");
  assert.equal(searchPromptTemplates("", "Voice").length, 1);
  assert.equal(searchPromptTemplates("no-such-template", "All").length, 0);
});
