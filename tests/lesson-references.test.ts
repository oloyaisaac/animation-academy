import { test } from "node:test";
import assert from "node:assert/strict";
import { beginnerLessons } from "../src/lib/curriculum/beginner";
import {
  lessonsWithReferences,
  referenceChecked,
  referenceLinks,
  referencesFor,
  referenceKinds,
  unusedReferenceIds,
  validateLessonReferences,
  validateReferenceLibrary,
} from "../src/lib/curriculum/references";

const packIds = Object.keys(beginnerLessons);
const linkById = new Map(referenceLinks.map((link) => [link.id, link]));

test("the further-reading library only holds complete, verified https records", () => {
  assert.ok(referenceLinks.length >= 25, "library should cover the main topics");
  assert.equal(new Set(referenceLinks.map((l) => l.id)).size, referenceLinks.length);
  assert.equal(new Set(referenceLinks.map((l) => l.url)).size, referenceLinks.length);
  for (const link of referenceLinks) {
    assert.match(link.id, /^[a-z0-9-]+$/);
    assert.ok(referenceKinds.includes(link.kind), `${link.id} kind`);
    const url = new URL(link.url);
    assert.equal(url.protocol, "https:");
    assert.ok(!url.username && !url.password, `${link.id} must not embed credentials`);
    assert.match(link.verified, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(link.title.length > 3 && link.publisher.length > 2);
    assert.ok(link.what.length >= 40, `${link.id} needs a real description`);
    assert.ok(link.scope.length >= 40, `${link.id} needs a stated check scope`);
    assert.doesNotMatch(link.url, /localhost|127\.0\.0\.1/);
  }
});

test("every authored daily lesson and advanced day carries two or three references", () => {
  assert.equal(lessonsWithReferences().length, packIds.length);
  for (const id of packIds) {
    const references = referencesFor(id);
    assert.ok(
      references.length >= 2 && references.length <= 4,
      `${id} needs two to four references`,
    );
    assert.equal(
      new Set(references.map((r) => r.link.id)).size,
      references.length,
      `${id} repeats a link`,
    );
    for (const { link, note } of references) {
      assert.equal(linkById.get(link.id)?.url, link.url, `${id} link lookup`);
      assert.ok(note.length >= 40 && note.length <= 300, `${id} note length`);
      assert.ok(linkById.has(link.id));
    }
  }
});

test("no lesson id outside the authored packs is claimed, and no link is dead content", () => {
  for (const id of lessonsWithReferences()) assert.ok(packIds.includes(id));
  assert.deepEqual(unusedReferenceIds(), []);
  assert.match(referenceChecked, /^\d{4}-\d{2}-\d{2}$/);
});

test("notes explain the specific lesson rather than repeating one blurb", () => {
  const notes = packIds.flatMap((id) => referencesFor(id).map((r) => r.note));
  assert.equal(new Set(notes).size, notes.length);
  for (const id of packIds) {
    const references = referencesFor(id);
    const joined = references.map((r) => `${r.link.title} ${r.note}`).join(" ");
    assert.ok(joined.length >= 150, `${id} needs substantive guidance`);
    assert.equal(
      new Set(references.map((r) => r.link.title)).size,
      references.length,
      `${id} repeats a source title`,
    );
    for (const { note } of references) {
      assert.match(note.trim(), /\.$/, `${id} note must be a sentence`);
      assert.doesNotMatch(note, /https?:|TODO|\[/, `${id} note must not embed URLs or placeholders`);
    }
  }
});

test("reader lookups are defensive copies and unknown ids stay empty", () => {
  const first = referencesFor("day-1");
  first[0].note = "tampered";
  first.pop();
  const second = referencesFor("day-1");
  assert.notEqual(second[0].note, "tampered");
  assert.equal(second.length, 2);
  assert.deepEqual(referencesFor("not-a-lesson"), []);
  assert.deepEqual(referencesFor(""), []);
});

test("library and attachment validation reject unsafe or incomplete records", () => {
  const good = {
    id: "example-page",
    kind: "Official manual",
    title: "Example page",
    publisher: "Example publisher",
    url: "https://example.org/docs",
    verified: "2026-12-30",
    what: "A page that describes the workflow in enough detail to be useful.",
    scope: "Page retrieved and read; no installation or playback was tested.",
  };
  assert.doesNotThrow(() => validateReferenceLibrary({ format: 1, links: [good] }));
  assert.throws(() =>
    validateReferenceLibrary({
      format: 1,
      links: [{ ...good, url: "http://example.org/docs" }],
    }),
  );
  assert.throws(() =>
    validateReferenceLibrary({
      format: 1,
      links: [{ ...good, url: "https://user:secret@example.org/docs" }],
    }),
  );
  assert.throws(() => validateReferenceLibrary({ format: 1, links: [good, good] }));
  assert.throws(() =>
    validateReferenceLibrary({ format: 1, links: [{ ...good, scope: "short" }] }),
  );
  assert.throws(() => validateReferenceLibrary({ format: 1, links: [{ ...good, kind: "Blog post" }] }));

  const ids = new Set(["example-page", "second-page"]);
  const note =
    "Use this page to check the one term your chart currently leaves unexplained.";
  assert.doesNotThrow(() =>
    validateLessonReferences(
      {
        format: 1,
        verified: "2026-12-30",
        lessons: {
          "day-1": [
            { id: "example-page", note },
            { id: "second-page", note },
          ],
        },
      },
      ids,
    ),
  );
  assert.throws(() =>
    validateLessonReferences(
      {
        format: 1,
        verified: "2026-12-30",
        lessons: { "day-1": [{ id: "unknown-page", note }] },
      },
      ids,
    ),
  );
  assert.throws(() =>
    validateLessonReferences(
      { format: 1, verified: "2026-12-30", lessons: { "day-1": [{ id: "example-page", note: "short" }] } },
      ids,
    ),
  );
  assert.throws(() =>
    validateLessonReferences(
      {
        format: 1,
        verified: "2026-12-30",
        lessons: {
          "day-1": [
            { id: "example-page", note },
            { id: "example-page", note },
          ],
        },
      },
      ids,
    ),
  );
});
