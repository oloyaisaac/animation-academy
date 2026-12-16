## Email links selected instead of Google — current rollout decision

Owner chose the passwordless email alternative. Email address + “Email me a sign-in link” is now the primary entry, not hidden under an existing-account disclosure. Removed Google entry/linking actions from UI/API; no Google Cloud/billing/provider configuration is required. Public root remains device-only Academy, private routes/RLS/readiness/AI checks unchanged. Existing users only (`shouldCreateUser:false`): no replacement identities, account merges, DB migrations or data/configuration changes. New user enrolment is intentionally not implemented or implied.

130unit/integration + typecheck/build PASS; targeted11auth/draftbrowserPASS. New mocked real-SDK email OTP contract verifies PKCE, callback URL, create_user=false and no password; existing mock exchange/restore/refresh/signout coverage retained. Earlier full59browserPASS applies to preceding Google-entry runtime, not this final email-only delta. No lint script exists. No real email sent or session claimed in this increment. PR12 was externally merged; email-only follow-up requires its own reviewed release. Live delivery, exact Supabase redirect allowlist/email template, existing owner UUID/session persistence and production acceptance remain OPEN. Supabase email capability was previously verified enabled, not delivery. Preserve existing SMTP/confirmation/security settings; don't buy services or paste credentials into chat.

Owner acceptance after deployment: /login → existing account email → Email me a sign-in link → open newest email link in SAME browser. Check spam and avoid repeated sends due to provider rate limits. A generic “if account…” message is not delivery proof. Verify original learner work/account, refresh and sign-out. If callback/identity differs or work seems missing, stop; do not recreate/merge/import accounts. If delivery fails, diagnose sanitized error/configuration; do not claim unlimited/free email or disable verification. Local port3007 preview is available, but cross-origin development callback must be explicitly allowlisted before a live email test. Don't test from localhost on a remote user's machine.

This decision supersedes Google-required rollout instructions below; historical implementation/test records are retained, not rewritten as email-live proof.

## Passwordless/public-entry increment — local verified; hosted Google/deployment OPEN

User authorized removal of app-specific password UX. Inspected auth/proxy/callback/server cookies, cloud ownership/RLS, PRD/requirements and live read-only auth metadata. Public `/` now renders existing browser-local Academy with device-only warning, not cloud state. `/app`, `/account` and private APIs retain authentication/RLS/readiness. Continue with Google uses real Supabase PKCE OAuth; signed-in Connect Google uses linkIdentity; existing-account-only magic links preserve recovery without a new password. Legacy auth URLs show the same passwordless entry. No identities/UUIDs migrated, no DB/RLS/config/environment changes, no dependencies, no deployment.

Hosted public Auth settings: Google disabled, email enabled. Baseline/post-test:1confirmedemailuser/1profile/2learners/0cloudprojects/0Studiorecords; learner progress fingerprint63d3733f60d540ba04cb93026bde894d unchanged. This is not live Google acceptance. Exact Google/Supabase settings, linking safeguards, public/private map and acceptance checklist: docs/PASSWORDLESS_AUTH.md. Do not retire existing recovery or manufacture replacement accounts; preserve original UUID and AI allowlist. Provider client secret belongs only in Supabase dashboard, never chat/source/client.

129unit/integration + typecheck + productionbuild PASS; full59browserPASS(5.8min), targeted16PASS. Real SDK PKCE/session/refresh/signout tests use MOCK transport; no real Google sign-in or email delivery. Lint attempted but no lint script exists; no lint pass claimed. First browser alert-selector and JWT-fixture failures corrected in tests, all rerun. AUTH-02 in_progress: owner Google provider configuration/manual-link/redirect/email validation, reviewed deployment and real session/ownership/two-account/cloudCAS acceptance remain OPEN. New increment supersedes older hosted-entry lock/password-UI guidance, not historical evidence.

## BRAIN-02 production closure
Runtime7a2536795a898f572646ce77470c607a0f0dfe94 deployed exactSHAas dpl_E5UnXw6kjTf4sW6HunTPRs3XP8F6READY/PROMOTEDathttps://animation-academy-phi.vercel.app. FreshpostdeployrealHTTPSdisabledAI200,foreignorigin400,anonymouscloud401PASS. Hosted013ledger20261215133047/behavior/isolation/unchangedprivateprogress and114unit/typecheck/build/FULL51browserPASS recorded below and in BRAIN_ITEM_SCHEDULING.md. No new authenticated productionbrowser/CASsession or provideractivation is claimed. This specific item-scheduling task iscomplete; broaderworkflowacceptance remainsdistinct. Follow-upPR9open after externalPR8merge.

## Daily-system follow-up — runtime d774bd5, local + hosted evidence

- `npm test`:105/105PASS, including separate mocked provider contracts and real embeddedPostgres constraints/RLS/quota tests.
- `npm run typecheck` and productionbuildPASS.
- FULL `PLAYWRIGHT_BASE_URL=http://127.0.0.1:3002 npm run test:e2e`:50/50PASS(5.8min). Newflow submits all5exercises/scenario/shared/weekly, observedrubric and weaknessrevisioncard,7reflections/resume,10Brainanswers/ratings, personalmistakesearch, disabledAIandforeignorigin, youngerprofiledenials; priorStudio/provenance/auth/darkmobile/contentregressions pass.
- Newbrowser first failures: exact label locators included selectoptions/filledtextareacontents. Use accessible role+name selectors; kept all assertions. Scoped historical completioncheckboxassertions to explicitly labelled legacycompletionregion rather than new sessionchecklist.
- Hosted migrations010/011/012 verified by ledger versions20261215125648/20261215125749/20261215125809; guardsenabled,5tablesRLS,0AIownersenabled. Privateprogressfingerprint59be2ae9322d755758d8c67614c08632UNCHANGED across migration.
- Hosted SQL fresh rollback-only syntheticowner/outsider: versionedevidence/submissionprojection,3criterionreviewprojection,append-onlydenial,otherownerreadexclusion,directhistorywritedenial and disabledAIreservationdenialPASS. All syntheticusers/progress/evidence/submissions rolledbackandabsenceverified. No email/providerrequest or existingrecordmutation. This verifies real hostedSQL/RLS, not a new authenticatedHTTPSUI/CASsession.
- Verceldeploymentdpl_51cBxvW3aN7dUUcvvUXz3FH9Qstx exactSHA d774bd5044866ef1c98ab6abc1cb7f259531151f READY/PROMOTED at https://animation-academy-phi.vercel.app.
- Real productionHTTPS: same-originPOST/api/assistant200/disabledtrue;foreignOrigin400;anonymousPOST/api/cloud401. No liveconfiguredproviderchecks,paidactivationorcostclaim. Gemini live use server-blocked by current terms; OpenRouter remainsdisabled.

Remaining acceptance is explicit in DAILY_SYSTEM_AUDIT.md, including item-level age/adaptive scheduling, all-form drafts, advanced-study daily conversion/bespoke authoring and fresh authenticated hosted full workflow verification.

## Daily enhancement DAILY-01 — 2026-12-14 (local)

Implementation f16513b; follow-up test-harness fixes use configured Playwright baseURL rather than hard-coded port3000. Fresh npm test **96/96**, typecheck **PASS**, production build **PASS**, targeted browser **9/9** and follow-up FULL browser **47/47 PASS (5.3min)**. First full run45/47failed: auth same-origin test supplied the wrong port and fresh-context theme tests opened old-server URLs; corrected URL selection without weakening assertions, reran entire suite. No runtime changes after tested build.

New coverage: exactly five mixed grounded questions across 30 bundled+30 hosted-v4 lesson inputs, malformed/empty/duplicate responses, append-only transitions and local Postgres trigger, unchanged legacy progress, model gating, saved revisions, mobile layout and separated profile storage. Existing Studio/approval/evidence/auth/dark/responsive regressions pass. No hosted migration010 application, live auth/RLS/provider verification, AI feature or full daily-system acceptance is implied.

# Test report — 2026-12-14

## Passed
- `npm run typecheck`: TypeScript, no errors.
- `npm test`: **9/10 unit/content tests**. Twelve stages and multiple substantive lessons; daily schedule =120 minutes; lesson sequence; completion gate; version preservation; approved asset immutability; episode checklist gate; HTTPS publication URL validation; Studio modules and actual video metadata.
- `npm run build`: Next.js optimized production build succeeded.
- `npm run test:e2e`: **8/8 browser tests**, Chromium against the local production server. See `tests/e2e/academy.spec.ts`.
  1. Dashboard/roadmap/daily navigation and incomplete assessment rejection; no page errors in that flow.
  2. Complete a lesson, reload progress, switch to young track with separate zero progress.
  3. Create project and episode script, edit revision, complete 11 quality checks, approve, reload, create unlocked next revision.
  4. Upload PNG, render image, download original filename, reload and retrieve IndexedDB asset.
  5. 390px mobile navigation, editor, Escape close, no horizontal page overflow in checked views.
  6. Create series, character, reference metadata, panel, prompt, scene, audio metadata, final-version metadata and task; retrieve/search prompt; reject a publishing record without an approved episode.
  7. Submit a learning project and promote it as an experimental Studio asset with source-assignment provenance.
  8. Generate original WAV and canvas-recorded WebM fixtures; upload them, play them with advancing currentTime, and download the video.

Desktop dashboard screenshot was inspected visually at 1440px. The screenshot is an ignored intermediate check, not a deliverable or product asset.

## Live database structural verification
Supabase foundation migration succeeded. Query returned six public tables, RLS true on each, nine public policies, no anonymous policies, bucket private with 40 MB limit. Public signup was disabled and confirmed by the auth configuration response. These checks **are not cross-user authorization tests**.

## Not tested / not complete
Registration/login/invitation flows; live frontend-to-database persistence; cross-user personal/shared file isolation; email delivery; actual cloud upload/download; collaborative concurrency; real review feedback; storage revocation; full WCAG audit; all-device/resolution coverage; Safari and iOS; all curriculum links; third-party video playback/embedding on a real learner network; every Studio asset type’s actual binary upload; final episode publishing-record positive path; production browser behaviour behind Vercel authentication.

Image binary round-trip and playback of original WAV/WebM uploads are tested locally. Other audio/video codecs and large-file behaviour still require coverage.

## Issues encountered and resolved
- Initial TypeScript failure: Lucide `Map` shadowed native `Map`; renamed icon import.
- Browser CDN blocked by network restrictions: installed npm-bundled Chromium and extracted its provided libraries instead.
- Dev server blocked local HMR origin and left interactions unhydrated in local tests: added explicit local origins; final preview and tests use a production server. No production hydration issue observed.
- Browser assertions made too-broad selections or assumed view state survived reload: narrowed semantic locators and explicitly navigated after reload. Final suite passed.

## Verification limits
A passing local suite does not prove cloud security or final delivery. Final hosting status and any verification restrictions are documented in AGENT_STATE.md and the completion report.

## Hosting privacy correction
The first deployment reached READY and its immutable URL redirected to Vercel SSO, but a generated production alias unexpectedly served the Academy publicly. No learner data was present or sent to the cloud. Hosted builds were changed to fail closed with a private-setup gate until real auth is implemented. This is not a functional authenticated deployment. See the latest AGENT_STATE.md for follow-up verification.

Corrective deployment reached READY. A fresh external production-alias fetch verified only the private-setup screen. No full hosted learner workflow is claimed. Hosted gate unit test passed; total unit tests are 10.

## UI-DARK-01 — 2026-12-14
Latest clean run: `npm test` 15/15; `npm run test:e2e` 16/16 (3.2 minutes), `npm run typecheck` and `npm run build` passed. All 8 baseline workflows retained. Added dark default, explicit light/dark refresh persistence, legacy-data preservation, disabled/corrupt storage, no-JS/server fallback, pre-hydration preference, all major Academy/Studio views at 1440/390px, overlays/validation/inputs, populated detail/history/prompt editor/Kanban/timeline, missing media and 404. Token contrast assertions cover both palettes (AA text and 3:1 input/focus boundaries); rendered audits detect accidental bright surfaces and horizontal overflow. Local dashboard visually inspected. This is Chromium coverage, not Safari certification or a complete accessibility audit. Hosted check pending.

### Hosted dark deployment evidence — 2026-12-14
- App source commit: `bbd908691cfca7dbbe9ef7fb78ffe6f90d1384ff`, current Arena branch. Production deployment `dpl_BzXRVSZ4n3GdSjYxpavf61qjreNV` reached READY with alias assigned: https://animation-academy-phi.vercel.app .
- After READY, fresh external retrieval (`?verification=dark-ready-bbd9086`) returned the expected private-setup gate and no Academy/Studio content. Gate remains intact; auth/cloud work is still incomplete.
- Actual hosted browser navigation attempted via Chromium, but network returned `net::ERR_CONNECTION_CLOSED`. External page reader supplies text, not screenshot/computed styles. Therefore **hosted visual/computed-style dark verification is NOT complete**. Do not infer it from READY or the text response. UI-DARK-01 remains in_progress solely for this acceptance check.
- Local production visual review covered dashboard and populated prompt-editor screenshot; all 16 browser tests passed again after extending the 404 light-persistence check. Palette tests: 15/15 unit. Existing workflows preserved.
- Next: open the production alias in a browser with Vercel network access and inspect gate at desktop/mobile sizes, confirm charcoal backgrounds/light text, no white loading frame and explicit stored light preference. Do not remove gate to test hosted learner workflows.

## AUTH-01 checkpoint — 2026-12-14 (not full acceptance)
- `npm run typecheck`, `npm test` **23/23**, `npm run build`: passed.
- Clean full `npm run test:e2e`: **20/20** (all 16 previous tests + 4 auth/API contract tests).
- New unit tests: additive migration review/duplicate/conflict handling, learner overwrite refusal, historical file enumeration, MIME/size checks, uncertain retry operation reuse and cross-device conflict blocking.
- Auth browser form success/error/loading/network tests intercept responses: they are **UI contract tests, not live auth/email proof**. Actual server checks deny anonymous `/api/cloud`, `/api/files`, `/api/auth`, redirect protected pages to login and reject cross-origin writes.
- Actual Supabase SQL role matrix and document guard scripts passed; fixtures rolled back. Initial tests caught owner-upsert visibility and ambiguous Storage-policy name correlation, fixed with additive migrations before passing rerun.
- Still untested: real registration/email confirmation/recovery, positive password login/logout/session persistence and refresh, actual authenticated cloud browser CRUD/import/media, second-device retrieval, Storage HTTP binary authorization, every requested new domain entity. No controlled test recipient supplied; custom SMTP absent; sandbox outbound Supabase/Vercel browser access restricted. Do not count passing mocks as these checks.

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

## BRAIN-02 — fresh item-scheduling acceptance
114/114unit/integration,typecheck,productionbuild and FULL51/51browserPASS(5.5min). Includes all3supportbandintervals,1–5adaptivebounds,30dayintervalcap,source/termidentity,early/same-sessioninflationprevention,duepriorities,retryrecovery,modeeligibility,JSONBroundtrip,legacyhistorypreservation and forged/deleted/missingreceiptdenial. New mobile browser flow uses an actual lesson attempt, persists teen/level4, fails one item, reloads its20minutedue, tests explicitly labelled early practice, advances clock to due, succeeds atlevel3 with18hourspacing, preserves old score and isolates younger defaults/history.

Migration013 applied hosted as20261215133047. Real hosted synthetic-owner SQL verified persisted12houryounger interval, forged-date/deletion/difficulty denial and outsider read exclusion; all fixtures rolled back and absence verified. Existing private-progress fingerprint59be2ae9322d755758d8c67614c08632unchanged. No live provider/paidactivation/newauthenticatedbrowserclaim. New deployment evidence follows in current AGENT_STATE.
