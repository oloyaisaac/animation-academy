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
