# Curriculum structure

## Available teaching sequence
24 authored foundation lessons, two in each of twelve stages. This is **not** the complete requested master curriculum: stage projects will need additional sessions and explicit rubrics. Each lesson has a specific practical task and six actionable steps; they are not empty stage headings.

1. Fundamentals: frames/spacing, bouncing ball.
2. Styles: technique comparisons, educational production analysis.
3. Story: goals/obstacles/resolution, timed episode script.
4. Character: silhouette/personality, reference bible.
5. Storyboard: six-shot planning, continuity/animatic.
6. AI images: controlled prompts, environment selection.
7. Consistency: identity invariants, twenty-variation review plan.
8. AI video: single-motion shot briefs, clip selection.
9. Acting/audio: emotion poses, clear two-character dialogue.
10. Editing: rough cut, delivery/captions/QA.
11. Production: repeatable handoffs, introductory Krita/Blender.
12. Brand: original identity/rights ledger, responsible publishing.

Each day has a 120-minute schedule: 10 review, 25 concept, 20 demonstration, 15 examples, 35 practice, 10 reflection/assessment, 5 organization. Large stage deliverables are goals to build toward, not a promise that a beginner will finish an entire series in two sessions.

## Data model
Material is in `src/lib/curriculum.ts`, independent of UI. `stages` define stage ids, descriptions, topics and projects. `lessons` define day, stage, title, objectives, prerequisites, simple and detailed explanations, worked steps, terminology, assignments differentiated by track, shared work, knowledge check, practical criteria, reflection, reading, video where verified, research, submission instructions and next id. `schedule`, `videos` and `tools` have separate structures.

The reader includes an original timing/spacing diagram for Stage 1. Three original text worksheets can be downloaded. All illustrations and practice prompts are original, not redistributed cartoon assets. Famous cartoons appear only in educational discussion; episode-specific historical source verification is incomplete.

## Completion behaviour
Opening a lesson does not complete it. Completion requires the expected short-answer concept, all three practical self-review checks and a reflection of at least 20 characters. The expected concept is available as a hint. This is a **self-directed comprehension check**, not a secure graded examination. Real reviewer assessment, server grading, multiple independent questions and robust synonym acceptance remain to be implemented.

Progress is per browser-local track, with explicit completion ids, saved answers/reflections, logged study minutes and active dates. Active days are not misrepresented as a consecutive streak. No public score comparison is presented.

## Resource quality
One YouTube video is verified: AlanBeckerTutorials, “12 Principles of Animation (Official Full Series)”, 24:03. Use selected segments for Days 1–2; remaining days explicitly say no verified lesson-specific video is available and provide a partner demonstration fallback. Official no-cookie embeds are used, but live embedding was not fully tested on every network/device.

Krita, Blender and Flow official sources were retrieved. Some general reading links are broad and require better lesson-specific curation. Further AI alternatives, audio/music tools and commercial rights research remain open. No unverified free-credit promises are presented.

## Editorial next steps
Expand each topic into enough daily sessions for a complete beginner; cover all twelve principles explicitly, deepen style/history references, add worked image/shot examples, improve rubrics and assessments, verify lesson-specific videos for every stage, and provide larger original practice packs. Add content schema linting beyond the present structural tests and an authorized management workflow.


### 2026-12-14 activation follow-up
Authenticated `/app` now runs real bounded cloud/storage readiness checks rather than a manual release flag. A tiny private diagnostic file is retained per account; learning documents are round-tripped without content changes. No curriculum/schema migration is required. See docs/TEST_REPORT.md for evidence and remaining recovery/cross-device acceptance limitations.


## 2026-12-14 — Curriculum expansion increment 1 (current checkpoint)
Audited all 24 existing introductions and their actual exercises plus reader/resources/glossary/progress/Studio/database relationships. Four-way findings and fifteen-subject mapping: `docs/CURRICULUM_AUDIT.md`; exhaustive remaining coverage: `docs/CURRICULUM_EXPANSION_SCOPE.md`; dated research: `docs/CURRICULUM_RESEARCH_2026-12-14.md`. PRD updated additively with CURR-EXP-01…15; only scoped CURR-EXP-01 completed.

**Implemented:** 30 lessons now (original 24 preserved + six foundation workshops):
- `foundation-weight` / Day 25 — Falling objects: gravity, weight and impact.
- `foundation-pendulum` / Day 26 — Pendulums, arcs and slow in / slow out.
- `foundation-jump` / Day 27 — Anticipation, balance, jump and landing.
- `foundation-overlap` / Day 28 — Follow-through, overlap and secondary action.
- `foundation-staging` / Day 29 — Staging, solid form, exaggeration and appeal.
- `foundation-walk` / Day 30 — A first walk cycle: contacts, passing and looping.

Recommended Next/Previous and dashboard continuation go day-1 → day-2 → six workshops → day-3…day-24. Day labels/IDs 1–24 remain unchanged so historical workspace lesson selections and completed IDs retain meaning. Workshops appear in Stage 1 and the existing workspace lesson selector; their new terms flow into the existing searchable glossary. Diagrams use original accessible inline SVG charts with explanatory captions, not copied character art. Each workshop has substantial simple/detailed teaching, three objectives, prerequisites, terminology, an original example, six practical steps, topic-specific adult/young/shared work, one concept question, three output criteria, two reflections, submission instructions, a checked reading/video and observation/chapter guidance. Each is a flexible 120-minute practice session, not a promise of mastery.

New workshops require an appropriate Submitted workspace record before self-assessed completion. Store its ID, title, version, owner, lesson ID, date and explicit `review: self-assessed` under optional `practiceEvidence` in that learner’s existing progress. Only that learner’s or shared work for the same lesson is selectable; drafts/unrelated/other-track records are excluded. This is evidence linkage, NOT independent assessment, secure grading, completed competency tracking or a new publication permission. Original records/history remain untouched; promotion still makes an Experimental Studio copy. Legacy lessons keep their existing completion rules.

**Verification:** `npm test` 36/36; `npm run typecheck` pass; `npm run test:e2e` 24/24; `npm run build` pass. New browser coverage includes all six Next transitions, explicit return to day-3, mobile no-overflow and dark rendering, original chart accessibility, reading URLs, required submission/version evidence persistence, learner isolation, vocabulary search and differentiated younger assignment. Existing Studio/attachment/playback/history/promotion/theme/auth regressions all pass. These are local production-build browser tests and mocked protocol positives, not live signed-in cross-device proof. External resources retrieved: official Krita/Blender documentation, actual AlanBeckerTutorials video metadata/chapters, preliminary Kdenlive installation research. No new AI age/price/region claims or invented video links.

**Deployment:** exact implementation `04a94234c29c0eea7d5c122f0a26cb4656c332b7`, Vercel `dpl_7LXJQGW76N6Fe4UUopgGw1No2yn4`, READY/PROMOTED, alias `https://animation-academy-phi.vercel.app`. Authenticated hosted visual/readiness/recovery/second-device acceptance remains unverified here.

**Next, not implemented:** CURR-EXP-02 database-backed published lesson delivery using existing curriculum tables (reader still bundles reusable content), full evidence-based skill/assignment/shared milestone review; then preparation/tool verification, deeper core, prompt centre, environments, movement/action, acting/lip-sync/audio, video, substantial post/manual/feature/business courses and categorized saved glossary. No new stage placeholders or live schema changes were made. No claim that the fifteen-course beginner-to-professional programme is complete.

## 2026-12-30 — Lesson further reading (verified link layer)

Each of the 80 study packs (30 core, 50 advanced) now carries two to four optional outside pages beside its teaching, plus a note saying how each page clarifies that specific day. Data lives in `content/reference-library.json` (32 checked sources with content and check-scope statements) and `content/lesson-references.json` (167 attachments). The reader shows the block for daily lessons, advanced learning days show their own study's links rather than the parent lesson's, and the resource library indexes all sources in a searchable directory.

This is study support, not curriculum expansion: no new objectives, exercises, assessments, projects or permissions, and opening a link never completes a day. A source may only be listed after its public page was actually opened; the check date, contents and limits are recorded, and nothing is asserted about installation, streaming, region, price or asset rights. Independent human re-check is tracked in `docs/review/further-reading-ledger.csv` and remains `PENDING`. Policy, coverage, add/repair steps and known gaps: `docs/LESSON_REFERENCES.md`.
