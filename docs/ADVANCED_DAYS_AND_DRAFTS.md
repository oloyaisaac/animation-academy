## Draft hardening and study-specific Brain sources — 2026-12-14

Implemented: full substantive form coverage inventory in docs/FORM_DRAFT_COVERAGE.md, field-shape restoration checks with persistent warning/safe fallback (incompatible data remains exportable), UTF-8 size limits, record editor close/resume/discard/success-clear lifecycle, evidence reviews separated by target AND record, same-tab account-ID-scoped nickname drafts (not cloud-applied until explicit Save). Authentication/password/file bytes/consent remain excluded. Practice text remains intentionally available for revisions rather than silently erased on submission.

Brain now includes only actually practiced published studies, keeps parent FK, adds optional immutable studyId and study-prefixed item keys, isolates review weakness/source scheduling, and links back to the actual advanced day. Existing parent item keys/history are unchanged. Fixed local advanced directory to attach existing supplements to recommended lessons, discovered by real browser test.

Checks:121 unit/integration PASS; typecheck/build PASS; FULL54 browser PASS before final UTF-8/root-prototype-only guard delta; all four draft-browser checks and both existing database-reader checks PASS against final build. Added mock-transport cloud failure→identical retry→conflict→export test PASS after correcting its test-only navigation for nonempty course history. Mock transport is NOT authenticated hosted proof.

Hosted014 migration/deployment pending this checkpoint. Fresh authenticated production browser acceptance is BLOCKED by unavailable signed-in production browser/network from this sandbox; direct HTTPS connection fails and gh Actions secrets access403. No real account password requested, no auth bypass, no fixture users created, no new API keys/AI activation. Remaining user action, if network/session remains unavailable: sign in on production to verify two-tab cloud save/conflict workflow. Existing RLS and history protections must remain enabled.

## Advanced-day / unfinished-draft increment — 2026-12-14 (local, NOT production accepted)

- Added Academy navigation for all 50 existing published advanced studies, retaining original parent lesson FKs. Each uses study teaching, five mixed questions, five exercises, primary-only scenario, shared work, seven reflections and scoped persistent plans/work targets. Scoped practical counts/revision queues avoid mixing sibling studies.
- Added eight original incorrect→diagnosis→repair→improved teaching cases. These are authored examples, not learner evidence; not one bespoke case per study.
- Added bounded per-learner JSON form drafts and converted substantive learning/Studio inputs; no passwords, file bytes or guardian consent restored. Existing local/cloud transport carries drafts. A saved draft is not a submission or mastery.
- Added migration 014 for draft bounds and parent-study association checks; tested locally in PGlite, NOT applied to hosted database.
- Typecheck, build and 118 unit/integration tests PASS. Dedicated browser unfinished-response reload/profile-separation check PASS. Full existing 51-test browser regression PASS (8.5min). A concurrent duplicate run was stopped after two failures; both affected Studio tests PASS in isolated rerun. New unfinished-draft browser test PASS.
- Remaining acceptance: browser study switching/draft lifecycle/full form audit, stronger corrupt-draft shape handling, advanced-study Brain source identities (not implemented; deliberately avoided parent-ID item collisions), authenticated production UI/cloud CAS, hosted migration and exact-SHA deployment. Do not infer authenticated acceptance from connector access or anonymous probes. No AI activation or Studio/learner reset.
- Exact next task: complete study/draft browser coverage and source-specific Brain grounding before migration/deployment; then sign in through a real authorized production browser session and prove cloud save/reload/conflict handling. No production session has been established in this increment.

### Data contract

`dailyLearning.attempts[].studyId` is optional for backward compatibility. `lessonId` remains the original lesson FK. Advanced plan keys and submission targets begin `study:<study-id>`; no historical keys are renamed. Private `progress.formDrafts` stores JSON-only bounded inputs alongside learner state. Imported JSON is bounded but individual field shape validation still needs hardening before broad production acceptance. Existing file upload/save controls are still required; drafts never persist a selected File object.

### Validation boundaries

Migration 014 validates new study association against published lesson JSON and does not rewrite existing progress. Existing append-only guards continue to protect saved submissions/attempts. This migration is pending hosted application. Local SQL tests do not prove hosted RLS or browser authentication. Runtime cloud transport is reused, not newly certified here.
