# Animation Academy — Learn. Create. Animate.

A working **browser-local first release** (available in the Arena live preview), with separate Learning Academy and Animation Production Studio navigation. **The full master project is not complete.** See `prd.json` for remaining requirements and `AGENT_STATE.md` for the exact handoff.

## Implemented and browser-tested
- Responsive dashboard and 12-stage roadmap; 24 authored introductory lessons with 120-minute schedules.
- Adult and younger learner explanations/assignments, shared practice, glossary, practical self-review, knowledge checks and reflections.
- Separate local progress, explicit completion, actual session timer, metadata exports and resumable browser data.
- Personal/shared learning projects and submissions, notes, and experimental promotion into Studio.
- Studio project/series/character/episode/script/panel/prompt/scene/audio/assembly/task records.
- Search and project/status filters; uploads and media previews; downloads; revision snapshots; locked approved records; new draft versions.
- Task Kanban and deadline ordering, episode quality gate, publication records (no automatic publishing), storyboard plan export.
- One verified educational YouTube resource, official tool sources, original worksheets and original SVG illustration.
- Optional further reading inside every study pack: 32 checked outside pages from 15 official/educational hosts, 167 lesson attachments with a per-lesson note, plus a searchable directory in the resource library. Links never count toward completion. See `docs/LESSON_REFERENCES.md`.

Hosted builds deliberately show a private-setup lockout until real authentication is implemented. This avoids exposing the Academy through an unprotected production alias. See `docs/COMPLETION_REPORT.md`.

## Important limitations
Browser profiles **are not authentication**. Data is held in localStorage and files in IndexedDB on one browser/device. Anyone with that browser can switch profiles. Do not use this preview for sensitive learner data or as the only copy of important assets. Metadata backup excludes files.

Supabase has been provisioned on its free plan with **six foundation tables, RLS, private bucket and disabled public signup**. The frontend is **not connected** to it. The expanded normalized Studio schema is a **design draft, not an applied migration**. Cloud login, invitations, cross-device data, collaborator permissions, real reviewer feedback, comprehensive curriculum and additional verified resources remain pending.

## Run
```sh
npm ci
npm run dev
# Or test the production build:
npm run build
npm run start
```
Open port 3000. Servers bind to `0.0.0.0` for the Arena preview. No environment variables are required for the browser-local release.

## Quality checks
```sh
npm run typecheck
npm test
# With the app running on port 3000:
npm run test:e2e
```
10 unit/content tests and 8 Chromium browser tests passed on 2026-12-14. Build passed. See `docs/TEST_REPORT.md` for test scope and explicit exclusions.

## Layout
- `src/components/Academy.tsx`: Academy and Studio views, editors and learner workflow.
- `src/lib/curriculum.ts`: structured teaching material, sources and tools.
- `src/lib/studio.ts`: module schemas, revision rules and quality gate.
- `src/lib/storage.ts`: browser-local media adapter.
- `supabase/migrations/`: applied, tracked foundation SQL.
- `docs/design/`: unapplied expanded schema design.
- `tests/`: unit/content and browser tests.

See `SETUP.md`, `DATABASE_SCHEMA.md`, `CURRICULUM_STRUCTURE.md` and `docs/RESEARCH.md`.

## Default dark appearance
The existing Academy/Studio now uses centralized semantic tokens (`src/app/theme.css`). Dark is the server and first-paint default. Settings retains optional Light/Dark choices, persisted independently in `animation-academy-theme`. Existing learner records and IndexedDB media are unchanged. Legacy automatically saved light values are treated as the old default; choose Light in Settings to opt in again. No extra environment variables or services are required. Hosted builds remain locked until real authentication is ready.

## Auth/cloud implementation checkpoint
Server-backed account routes and a gated cloud adapter now exist; see SETUP.md and DATABASE_SCHEMA.md for applied migrations, configuration, import safeguards and limits. **Not yet accepted as a live cloud release:** real email/session/cross-device/media verification is pending and the hosted privacy gate is deliberately retained. Auth form contract tests are not proof of email delivery. Local preview continues to preserve existing browser data. Do not enable `CLOUD_AUTH_VERIFIED` until the documented live checks pass.


### 2026-12-14 activation follow-up
Authenticated `/app` now runs real bounded cloud/storage readiness checks rather than a manual release flag. A tiny private diagnostic file is retained per account; learning documents are round-tripped without content changes. No curriculum/schema migration is required. See docs/TEST_REPORT.md for evidence and remaining recovery/cross-device acceptance limitations.


## Curriculum expansion checkpoint (2026-12-14)
30 authored lessons: 24 preserved introductions and six Stage 1 foundation workshops. In Learning roadmap / Daily lessons choose Days 25–30, or follow Next after Day 2; display labels are stable IDs, not mandatory calendar days. New workshops require a Submitted project for that lesson in My workspace or Shared workspace, then selection in the lesson assessment. Self-assessed evidence is not mastery. Original records and Experimental promotion remain intact. Full audit, dated sources and remaining fifteen-subject scope are in docs/CURRICULUM_AUDIT.md, docs/CURRICULUM_RESEARCH_2026-12-14.md and docs/CURRICULUM_EXPANSION_SCOPE.md. Database content delivery and advanced courses remain open.
