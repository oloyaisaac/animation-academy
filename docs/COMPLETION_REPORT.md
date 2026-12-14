# Animation Academy — factual iteration report
**Date:** 2026-12-14  
**Overall status: substantial working browser-local release; the requested complete academy is NOT finished.**

## Links
- Repository: https://github.com/oloyaisaac/animation-academy
- Work branch: https://github.com/oloyaisaac/animation-academy/tree/arena/3ac9111c-animation-academy
- Hosted address: https://animation-academy-phi.vercel.app
- Interactive application: available in the Arena live preview (port 3000).

## Hosting verification
The initial Vercel build reached READY. Its generated production alias was found to serve the Academy without login, despite the immutable deployment URL being SSO-protected. No private learner data was present or sent to that deployment.

A corrective hosted-only private-setup gate was implemented and deployed from commit `756a7af`, deployment `dpl_EUWWuCSXCfU6UVU1BNLHAMHGmGPp`. The corrective deployment reached READY and a fresh external request verified the private-setup screen. This lockout does not implement learner authentication and must not be described as a finished private academy.

## Technology
Next.js 16.5.1, React 19.3.1, TypeScript 5.9.3, Tailwind CSS 4.3.5, Lucide icons. PostgreSQL/Supabase foundation provisioned; Vercel Hobby hosting; GitHub current branch. Local UI uses localStorage/IndexedDB, not cloud persistence.

## Delivered functionality
- Responsive Academy dashboard, 12-stage roadmap, daily reader, adult/young tracks and shared exercises.
- **24 authored introductory lessons**, with 120-minute schedules, practical steps, terminology, self-review and reflections. The complete requested curriculum remains open.
- **1 verified video**: AlanBeckerTutorials, 24:03. Official source/tool guides, glossary and original worksheets.
- Explicit completion, separated local progress, actual study timer and metadata exports.
- Local personal/shared learning projects, submissions, notes and promotion to experimental Studio assets.
- Separate Studio dashboard/navigation; project/series/character/reference/episode/script/storyboard/prompt/media/scene/audio/assembly/task/publishing records.
- Local binary uploads, image/audio/video preview and downloads; search/project/status filtering.
- Revision snapshots, locked approved assets/new draft versions, 11-check episode approval gate, task board/deadline view and storyboard JSON export.
- No automatic publication or misleading claim of professional in-browser editing.

## Database setup
Dedicated free Supabase project created. Six foundation tables applied, RLS enabled on all six, nine policies and no anonymous public-schema policies. Private 40 MB bucket. Public signup disabled. No accounts/invitations created. Application cloud adapter not implemented. Expanded normalized Studio schema remains an unapplied design draft.

## Test results
- TypeScript: passed.
- Unit/content/server-gate tests: **10/10 passed**.
- Chromium browser tests: **8/8 passed** locally, including learning persistence, mobile navigation, Studio saves/revisions/QC, image download, original WAV/WebM playback and experimental promotion.
- Production build: passed locally; first hosted build reached READY.
- Production dependency audit: 0 vulnerabilities reported.
- Live database structural checks: passed; cross-user security tests are not yet performed.

## Known limitations and remaining work
1. Real authentication, guardian provisioning, session controls and authenticated hosted Academy access.
2. Complete relational production database, cloud adapter, shared multi-device storage and cross-user isolation tests.
3. Comprehensive curriculum depth across every specified topic and project; further verified videos and AI tool/licensing research.
4. Genuine reviewer feedback, mixed assessments, robust grading and full backup/restore.
5. Richer season/episode/asset relationships, reference history associations, actual assembly selection UI, visual storyboard export and robust reordering.
6. Full accessibility/contrast, Safari/iOS, concurrency, large-file and production end-to-end tests.

**Important:** Browser profiles are not security boundaries. Do not upload sensitive learner information, and keep external copies of original media. The PRD intentionally leaves unfinished requirements open.

## Final external verification
Corrective deployment `dpl_EUWWuCSXCfU6UVU1BNLHAMHGmGPp` reached **READY** and was promoted to the production alias. A fresh external fetch to the alias with a non-secret verification query returned “A private space for your creative journey” and the message that learner sign-in/cloud workspaces are still being configured. It did not expose the interactive Academy. Earlier repeated URL fetches were cached by the retrieval tool; the fresh request confirmed the new response.

Only the **private setup gate** is verified online. The actual academy remains a local working release, not a completed authenticated production platform.

### Hosted dark deployment evidence — 2026-12-14
- App source commit: `bbd908691cfca7dbbe9ef7fb78ffe6f90d1384ff`, current Arena branch. Production deployment `dpl_BzXRVSZ4n3GdSjYxpavf61qjreNV` reached READY with alias assigned: https://animation-academy-phi.vercel.app .
- After READY, fresh external retrieval (`?verification=dark-ready-bbd9086`) returned the expected private-setup gate and no Academy/Studio content. Gate remains intact; auth/cloud work is still incomplete.
- Actual hosted browser navigation attempted via Chromium, but network returned `net::ERR_CONNECTION_CLOSED`. External page reader supplies text, not screenshot/computed styles. Therefore **hosted visual/computed-style dark verification is NOT complete**. Do not infer it from READY or the text response. UI-DARK-01 remains in_progress solely for this acceptance check.
- Local production visual review covered dashboard and populated prompt-editor screenshot; all 16 browser tests passed again after extending the 404 light-persistence check. Palette tests: 15/15 unit. Existing workflows preserved.
- Next: open the production alias in a browser with Vercel network access and inspect gate at desktop/mobile sizes, confirm charcoal backgrounds/light text, no white loading frame and explicit stored light preference. Do not remove gate to test hosted learner workflows.

## AUTH-01 deployment checkpoint — not definition-of-done
- Source `87b70509c79c4efd90254722cfb2b582ab5158a6`, production `dpl_8r4vcmUkR6H1Enm5XAYj4QksHbSU` READY and alias assigned: https://animation-academy-phi.vercel.app .
- Fresh external page retrieval confirmed `/login` renders the new form; unauthenticated `/app` redirects to `/login`; root retains the private setup gate. External `/api/cloud` retrieval failed without status details, so it is not counted as hosted authorization proof. Local server HTTP denial tests passed. Hosted Chromium is blocked by ERR_CONNECTION_CLOSED.
- Latest clean suite on this source/build: 23 unit + 20 browser tests passed, typecheck/build passed. Live SQL role matrix/document guard tests passed; final database counts confirmed zero test users/profiles/learners/projects/records/objects and private bucket/RLS intact.
- Release remains blocked: configure custom SMTP securely and approve a controlled test recipient, then perform actual registration/confirmation/login/logout/recovery/reset/session refresh, authenticated media/import and second-device persistence tests. UI mocks and SQL JWT-role tests do not prove those flows. General email registration cannot rely on Supabase's restricted default mail sender. No email confirmation bypass or learner-content gate removal performed.
- Remaining implementation gaps explicitly retained: complete missing normalized domains/shared editing, resumable uploads beyond current 4MB cloud proxy limit, durable offline outbox and full live integration suite. AUTH-01/DB-01 remain in_progress.


## 2026-12-14 — Activation follow-up
Replaced static CLOUD_AUTH_VERIFIED lock with bounded server-side session/cloud/storage readiness. Unchanged server snapshot is CAS-saved and independently read back; a tiny private diagnostic file is retained per account and read back; anonymous database/file and public-file reads must be denied. A 30-minute HttpOnly receipt is bound to the authenticated account/session, never granting DB permission. Failed checks show a specific error and safe retry. No browser content is imported/deleted.

Fresh evidence: 32/32 unit/protocol tests; 21/21 browser regressions; typecheck and production build passed. Positive protocol fixtures are mocked, not live hosted-account acceptance. User already demonstrated sign-in. Live metadata showed one confirmed account, no initialized profiles, private Storage and record RLS enabled. Recovery, actual signed-in production checks and second-device acceptance remain incomplete. Implementation commit de3e037; production deployment dpl_9BozXneToE2j25mHZVxGmDidi9nA requested (status pending verification at this entry).


Production deployment verified READY / PROMOTED: `dpl_9BozXneToE2j25mHZVxGmDidi9nA`, exact implementation SHA `de3e0370e10475eb52c1f042f08b664ce376d8f6`, alias `https://animation-academy-phi.vercel.app`. Hosted anonymous `/app` redirects to login. This verifies deployment/protection, not the user’s signed-in positive checks or recovery/cross-device acceptance.
