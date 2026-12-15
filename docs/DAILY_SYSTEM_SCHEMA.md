## RELEASE LIVE — implementation complete; authenticated browser acceptance OPEN

Productionruntime99c3bdda4e44988f747c13d0a4560c75191262a1 verified exact-SHA READY/PROMOTED dpl_EoCAPiJKGTdAUY9C8Br8Zb8torUr with alias https://animation-academy-phi.vercel.app. FINAL122unit/integration/typecheck/build/FULL57browserPASS. Hosted014ledger20261215150903/guards enabled;2learners and fingerprint395df3ca17e3391a69fc6d1212e2a458 unchanged. Real postdeploy server-side HTTPS login200/anonymouscloud401/curriculum401PASS, not authenticated UI proof. All implementation/deployment blockers for requested draft hardening, coverage/lifecycle controls, study/revision-specific Brain identities and hosted migration are closed.

Only remaining requested acceptance: fresh authorized production browser save/reload/two-tab CAS conflict check. This sandbox cannot connect to production HTTPS directly; GitHub Actions secrets access denied403. No credentials or fixtures were created, no RLS weakened, no real user password requested. Exact next action: owner signs in normally and follows docs/PRODUCTION_DRAFT_ACCEPTANCE.md; report pass/fail steps without posting passwords/cookies/private backups. APIkeys are NOT needed. Optional AI remains disabled pending separate provider eligibility review and secure server setup.

Commits a8e958f (draft safety/source IDs),95a9141(revision provenance),99c3bdd(draft lifecycle manager); PR10OPENhttps://github.com/oloyaisaac/animation-academy/pull/10. Do not reapply014. This final checkpoint supersedes deployment-pending notes below.

## Hosted014 applied / final revision provenance — 2026-12-14

Hosted migration ledger20261215150903 advanced_day_drafts_and_brain_sources applied from immutablea8e958f28adf4014c0dc3f86c118a495b074b80c with SHA25688caa0cf6ccfbd0b0e750347c4439f2e7e1eafee3c83a9b724e5c8891a034e8d verification. Both learner guards enabledO; valid tree accepted/forbidden constructor key rejected. Existing2learner fingerprint395df3ca17e3391a69fc6d1212e2a458 unchanged. No new credentials/fixtureusers/AIactivation.

Final small runtime correction follows original revision target IDs back to their advanced study without rewriting history, so advanced correction work cannot leak into the parent's Brain eligibility/weakness/counters.122unit/integration,typecheck/buildPASS. FULL54browserPASS before final bounds/revision-provenance delta; FINAL11affectedbrowserPASS (includes all7draft/database tests plus scheduler/daily workflows). Production final-runtime deployment next; authenticated hosted browser acceptance still requires authorized network/session, not APIkeys.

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

# Daily system schema — additive, 2026-12-14

No existing lesson IDs, progress fields, Studio versions or approved assets are replaced. Browser local mode and export use the existing profile envelope. Cloud saves retain owner RLS, transactional CAS and append-only validation.

## Knowledge: migration010
Optional `learners.progress.dailyLearning` stores immutable prompt/model/criteria snapshots, response and date. Existing answers/completion are preserved separately. Trigger guards direct writes, duplicate IDs, stable lesson references, history deletion and identity changes.

## Workflows: migration011
`learners.progress.learningSystem` contains version1 submissions, household reviews, personal mistakes and mutable day plans (five-level selection,8timeboxes, explicit session checklist,7reflection answers and resume draft). Before-write trigger projects new immutable entries into:
- `learning_submissions`: owner/profile FK, learner FK, lesson FK, workspace evidence FK + preserved version, kind/target/date, snapshotted brief/rubric/response.
- `learning_work_reviews`: owner/learner FKs and composite submission+learner FK; three scored0–2criteria with required observations, reviewer/date.
- `learning_mistakes`: owner/learner/lesson FKs, date and cause/detection/correction/before/after record.

Owner-only select RLS; anon/authenticated direct writes revoked. A narrowly scoped definer trigger performs projection transactionally from an owner-authorized learner write, checks workspace ownership/current or historical evidence version, blocks younger scenarios and immutable history changes. New indexes support learner/lesson/date and submission review retrieval. Revisions require a source submission from the same learner/lesson and a changed evidence version or record.

Brain sessions remain private version1 learner progress:10question snapshots, source lesson IDs, saved answer and one immutable recall rating per prompt. New attempts use new sessions, not edited scores. API validates shapes/transitions; DB trigger guards session identity, saved answers and ratings. These self-ratings do not confer competency.

Household lesson competency derives only from reviewed practical/scenario/revision evidence: demonstrated after a fully evidenced rubric; mastered only after at least3distinct submission days and3evidence versions including a transfer-level submission. This is household assessment, not independent certification or authenticated reviewer-role separation. Legacy completion/session checkboxes do not count.

## Optional AI: migration012
Private operator-written `assistant_settings` and owner-readable `assistant_requests` contain caps/receipts, not secrets or prompt/response histories. Security-definer reservation locks per owner before counting UTCdaily/monthly requests and reserved tokens. Quotas are conservative reservations, never refunded on errors. Missing settings/disabled row denies use. Owner can finalize their own receipt once, never edit caps/refund reservations. See AI_ASSISTANT_SETUP.md.

## Hosted application
Project `wqzuukeolaayqljaskqb`; connector-generated ledger versions:
-010 `20261215125648` daily_knowledge_history_guard
-011 `20261215125749` versioned_learning_workflow_projection
-012 `20261215125809` disabled_optional_assistant_quotas

The connector's initial migration result has null version; follow-up catalog query verified actual ledger entries, both enabled learner triggers, RLS on all5new tables,0enabled AI owners and0new submissions. Existing learner-progress aggregate fingerprint before011/012 and after: `59be2ae9322d755758d8c67614c08632`, unchanged. Service timestamps are Dec15 while task date is Dec14. No existing private record was modified and no AI owner enabled. This is schema/catalog verification, not fresh hosted end-to-end owner submission testing.


Follow-up hosted behavioral verification used a temporary invoker test routine with fresh synthetic auth/profile/learner/evidence IDs. Within a rolled-back subtransaction it exercised authenticated-owner projection, immutable history denial, observed rubric projection, outsider read exclusion, direct projected-table write denial and disabled AI reservation denial. Every assertion passed and fixture absence was verified after rollback. This is stronger than catalog-only verification, but still not a new authenticated browser/HTTP/CAS session. Production deployment and actual disabled/security HTTP smoke evidence are in TEST_REPORT.md.

## Item scheduler: migration013 (BRAIN-02)
Optional Brain preferences, immutable question scheduling metadata and append-only per-rating repetition receipts are stored in the same private learner progress envelope. Latest receipt per stable item key is the persisted due schedule; no drift-prone cache is stored. Migration013 independently validates references/counters/age-level bounds/UTCdue calculations and blocks receipt deletion/history edits. Existing version1 sessions without metadata are valid and not rewritten. Hosted ledger20261215133047; guard enabled, pre/post progress fingerprint unchanged; rollback-only hosted behavior/isolation tests pass. Full rule/data/test contract: BRAIN_ITEM_SCHEDULING.md. Future algorithm revisions must preserve interpretation of these rule1receipts.
