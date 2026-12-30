# Lesson further reading (verified link layer)

Status: **added 2026-12-30, structural tests and local browser tests passing. Human re-check pending.**

Every authored study pack now carries two or three optional outside pages beside its teaching, and each one states *how that page clarifies this specific lesson*. The reader already had two verified videos per day and one broad "additional reading" link; this layer replaces the vague part of that experience with named, scoped sources such as an official manual section, a legal explainer or a textbook chapter.

It adds no new lesson, project, assessment or permission. Opening a link never completes a day and never awards a skill.

## Where it lives

| File | Purpose |
| --- | --- |
| `content/reference-library.json` | 32 checked sources: title, publisher, kind, URL, check date, what the page contains, and what the check did **not** establish. |
| `content/lesson-references.json` | Per-lesson attachment: which sources, in which order, and a lesson-specific note (40–300 characters). |
| `src/lib/curriculum/references.ts` | Validation and lookups (`referencesFor(lessonId)`, `lessonsWithReferences()`, `unusedReferenceIds()`). Throws at import when a record is incomplete, so a broken record fails the build rather than shipping. |
| `src/components/BeginnerTeaching.tsx` | `BeginnerReferences` renders the block, or nothing when a lesson has no attachments. |
| `docs/review/further-reading-ledger.csv` | One row per source for independent human re-check; every review column is `PENDING`. |

Rendering surfaces:

- Daily lesson reader (all 80 study packs): below the reading link, above "Choose your tools".
- Advanced learning days: the study's own references, not the parent lesson's.
- Resource library: a "Further-reading directory" listing every source with the number of lessons that attach it, filtered by the existing search box.

## Coverage at this checkpoint

- 80 study packs = 30 core (24 daily lessons plus six Stage 1 foundation workshops) and 50 advanced study days.
- 167 attachments across 32 distinct sources, from 15 hosts: Krita, Blender (manual, licence, requirements), Kdenlive, Audacity support, Pixar in a Box/Khan Academy, OpenStax physics, U.S. Copyright Office, Creative Commons, WIPO, Blender Studio and Google/OpenAI developer documentation.
- 16 sources were retrieved on 2026-12-30 for this increment; 16 were carried over from records already dated 2026-12-14 in this repository (`src/lib/resources.ts`, `docs/PREPARATION_CENTRE.md`, `docs/AI_ASSISTANT_SETUP.md`, `docs/OPENROUTER_ACTIVATION.md`) and are marked with that earlier date rather than silently re-dated.

## What "checked" means here, and what it does not

A source may be listed only after the public page was actually opened. The record then states the check date, the page's content, and the limits of that check.

It is **not**:

- proof that a video plays, that a tool installs, or that a device meets requirements;
- proof of current price, credit allowance, region or age eligibility;
- a rights grant for any third-party asset, sound or image;
- an independent editorial or pedagogical review (see `docs/review/README.md`).

Wording in every record is deliberately restricted to what was observed. No lesson is titled, priced or promised on the strength of a link.

## Adding or repairing a link

1. Open the page yourself, in an ordinary browser session. Do not add a URL from memory, a search snippet or another site's citation.
2. Add a record to `content/reference-library.json`: unique kebab-case `id`, one of the allowed `kind` values, https URL with no credentials, `verified` date, and both `what` (what the page contains) and `scope` (what you did not establish). Both must be at least 40 characters of real content.
3. Attach it in `content/lesson-references.json` with a note that says what this page clarifies **in that lesson**, not a generic "read more". Keep 2–4 sources per lesson.
4. Add or update the row in `docs/review/further-reading-ledger.csv` and leave the human review columns `PENDING`.
5. Run `npm test` (the reference suite checks uniqueness, https-only URLs, coverage of all 80 packs, note length, sentence shape, and the absence of unused sources) plus `npm run typecheck` and `npm run build`.
6. If a page has moved, replace the URL and re-date the record; do not keep a dead link with an old check date.

Failures the validator rejects on purpose: `http://` URLs, URLs with embedded credentials, duplicate ids or duplicate URLs, an unknown `kind`, a short `scope`, a lesson with fewer than two sources, a duplicated source inside one lesson, and a note that embeds a raw URL.

## Known gaps

- **No human re-check yet.** Retrieval by an agent is weaker than a person confirming the page still matches its note. The ledger exists to force that pass.
- Several sources were recorded on 2026-12-14 and not re-opened on 2026-12-30; the record says so instead of implying a fresh check.
- Coverage is uneven by design: stage-6 to stage-9 (AI image, consistency, AI video, acting/audio) lean on eligibility pages and the Pixar in a Box units because no official, lesson-level documentation exists for those commercial tools. Those lessons still rely on their paper alternatives.
- No book is linked. Publisher pages are slow, often region-locked, and a "look inside" is not a readable chapter, so book references stay as prose suggestions rather than links.
- Python/Blender/editor menu labels change between versions; notes avoid exact button names for that reason.
- The legacy broad "additional reading" URL attached to each lesson object (Krita animation page, Blender animation index, Flow help) is **no longer surfaced in the reader**. The field is kept because the frozen database export and seed round-trip it; retiring the data would mean re-issuing a reviewed seed for a field the UI no longer shows.

## Companion layers (added 2026-12-30)

The reading layer is now one of five optional layers on a day. None of them completes a day.

| Layer | Content | Honesty limit |
| --- | --- | --- |
| Further reading | `content/reference-library.json` (32) + `content/lesson-references.json` (80 packs) | agent retrieval only; human re-check pending |
| Book citations | `content/book-references.json` (8 books, 33 days) | **no URLs at all**; editions and page numbers vary |
| Worked figures | `content/worked-figures.json` (9 original SVGs, 21 days) | authored geometry, not traced frames; not a substitute for drawing |
| Craft route | `content/craft-routes.json` (4 units, 32 stage 6–9 days) | practice evidence, never mastery |
| Video link health | `content/video-health.json` (27 ids) | oEmbed proves existence/title/author only — never playback, captions or region |

Printable stage packs (`npm run packs:build`, served from `/packs/stage-N.html`) reproduce the teaching, exercises, figures, book citations and dated addresses in one offline page with no script, no embed and no gated model answer.

## Book-citation procedure

1. Cite a book you have actually opened. Record title, authors, publisher, why it is worth reading, 2–4 topics to look at, and a caution that names the real risk (edition drift, price, region, adult-only examples).
2. Never add a publisher URL, a scan, a "look inside" link or a page count you cannot verify.
3. Attach it to a lesson with one note (40–300 characters) saying what that day should look for.
4. Keep at most two books per day; `validateBookReferences` throws at import if a note or count breaks the rule.

## Video link-health procedure

1. `https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D<ID>&format=json` returning the expected title and author is a *liveness* check only.
2. Record `status: "live-confirmed"`, the check date and the resolved title/author. If the id cannot be checked (synthetic Khan ids), record `earlier-record` with the original date.
3. Never upgrade a status to "watched", "reviewed" or "works in Uganda" from that call. Those stay in `docs/review/video-full-watch-ledger.csv` for a human.
4. Learner problem reports (`animation-academy-video-reports` in local storage) are private notes, not evidence about other learners or a moderation queue.
