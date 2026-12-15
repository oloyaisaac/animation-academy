## Advanced-day / unfinished-draft increment — 2026-12-14 (local, NOT production accepted)

- Added Academy navigation for all 50 existing published advanced studies, retaining original parent lesson FKs. Each uses study teaching, five mixed questions, five exercises, primary-only scenario, shared work, seven reflections and scoped persistent plans/work targets. Scoped practical counts/revision queues avoid mixing sibling studies.
- Added eight original incorrect→diagnosis→repair→improved teaching cases. These are authored examples, not learner evidence; not one bespoke case per study.
- Added bounded per-learner JSON form drafts and converted substantive learning/Studio inputs; no passwords, file bytes or guardian consent restored. Existing local/cloud transport carries drafts. A saved draft is not a submission or mastery.
- Added migration 014 for draft bounds and parent-study association checks; tested locally in PGlite, NOT applied to hosted database.
- Typecheck, build and 118 unit/integration tests PASS. Dedicated browser unfinished-response reload/profile-separation check PASS. Full existing 51-test browser regression PASS (8.5min). A concurrent duplicate run was stopped after two failures; both affected Studio tests PASS in isolated rerun. New unfinished-draft browser test PASS.
- Remaining acceptance: browser study switching/draft lifecycle/full form audit, stronger corrupt-draft shape handling, advanced-study Brain source identities (not implemented; deliberately avoided parent-ID item collisions), authenticated production UI/cloud CAS, hosted migration and exact-SHA deployment. Do not infer authenticated acceptance from connector access or anonymous probes. No AI activation or Studio/learner reset.
- Exact next task: complete study/draft browser coverage and source-specific Brain grounding before migration/deployment; then sign in through a real authorized production browser session and prove cloud save/reload/conflict handling. No production session has been established in this increment.

## Current follow-up deployment and acceptance

Runtime7a2536795a898f572646ce77470c607a0f0dfe94 is deployedREADY/PROMOTEDasdpl_E5UnXw6kjTf4sW6HunTPRs3XP8F6athttps://animation-academy-phi.vercel.app. Fresh114unit/integration,typecheck/build,FULL51browserPASS. Hosted010–013applied; rollback-only owner behavior/isolation checks and unchanged existing progress fingerprint verified. RealproductionHTTPSdisabledAI200/foreignorigin400/anonymouscloud401PASS. No provider activation. BRAIN-02persisteditem-levelsupport-age/difficulty/retryschedulingisCOMPLETE; see BRAIN_ITEM_SCHEDULING.md.

**Exact next broader task:** full hosted authenticated cloud-save/UI acceptance for the new daily workflows. Advanced-study daily-contract conversion, bespoke teaching-case authoring and all-form draft refinements remain separately open. These are not unfinished item scheduling. Gemini live use remains blocked by provider terms; do not work around that with a guardian checkbox.

# Daily learning enhancement audit — 2026-12-14

## Baseline and scope
Branch `arena/3ac9111c-animation-academy`, initial HEAD `c2fcfe3698f8b3863b6c01f279408dfdc81a41ce`, initially clean. PR8 already open. Prior authored-course acceptance does not satisfy this enhancement.

Read requirements/tracking and current lesson content, catalog/supplements, lesson reader and assessment, glossary builder, progress/cloud snapshot validation, auth/origin guards, Studio revision protections, migration conventions and local deployment settings. The previous audit is historical, not a current gap checklist. No private learner records or secret values were read. Supabase/Vercel live configuration, publication and fresh hosted authorization verification remain pending; existing identifiers/deployment evidence are historical only.

## Reuse versus gaps
- Reuse 30 stable lessons, 12 stages, authored supplements and 50 advanced studies. Do not duplicate their teaching as a new course.
- Reuse 108-term glossary/search/bookmarks and existing lesson resources; the small lesson terms remain connected to the existing course. New vocabulary deep-link placement remains pending.
- Reuse learner progress/CAS, owner-scoped snapshots and import validation; never reset answers, reflections, evidence reviews or legacy completion.
- Reuse workspace submitted evidence and immutable Studio approval/version guard. Knowledge practice does not create or approve Studio assets.
- Old single knowledge check/completion remains a **legacy completion flow**, not the requested new daily acceptance gate. It is intentionally not silently reinterpreted as competency.
- Missing: five evidence exercises, one adult-only scenario, shared contribution assessments, weekly projects, weakness-based revision days, dated mistake library, seven reflection prompts, full resume, difficulty adaptation, competency longitudinal model, Brain sessions and secure optional AI.

## All stable lessons
| ID | Lesson | Existing material | Enhancement status |
|---|---|---|---|
| day-1 | What makes a picture move? | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-2 | A bouncing ball that feels alive | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| foundation-weight | Falling objects: gravity, weight and impact | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| foundation-pendulum | Pendulums, arcs and slow in / slow out | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| foundation-jump | Anticipation, balance, jump and landing | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| foundation-overlap | Follow-through, overlap and secondary action | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| foundation-staging | Staging, solid form, exaggeration and appeal | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| foundation-walk | A first walk cycle: contacts, passing and looping | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-3 | A world of animation styles | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-4 | Study the method, not the character | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-5 | A character wants something | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-6 | Write a short episode script | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-7 | A silhouette with personality | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-8 | Build your first character bible | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-9 | Tell the story in six panels | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-10 | Continuity and the timed animatic | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-11 | Write a controllable image prompt | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-12 | Environments, references and selection | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-13 | Define what must never change | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-14 | Review twenty variations | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-15 | Direct one simple motion | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-16 | Select clips like an editor | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-17 | Act before you animate | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-18 | A clear two-character conversation | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-19 | Build a 30–60 second episode | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-20 | Export, subtitles and quality review | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-21 | A repeatable production pipeline | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-22 | Introduce Krita and Blender gradually | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-23 | An original brand with clear ownership | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |
| day-24 | Publish responsibly and plan ahead | Existing teaching, terms, assignment and criteria retained | Five knowledge questions added; five exercises/scenario contract pending |

Advanced studies/revision days are not yet converted to the full daily contract. Generated question coverage is not acceptance of substantial daily instruction, five exercises, scenario quality or human-reviewed content.

## DAILY-01 implemented slice
Five mixed **open-response** types (recall, vocabulary, explanation, application, comparison) use the actual loaded lesson fields. This does not yet supply multiple-choice/ordering/etc. Brain formats. Model guidance is absent from rendered UI until an attempt is saved; it is not an exam secrecy/security boundary because public lesson material is available. Feedback is explained comparison guidance, explicitly not a correctness verdict or numeric score. Revisions retain prompt/model/rubric snapshots for curriculum changes.

Actual prior practice from another lesson is linked when available; otherwise the UI truthfully reports empty history. Legacy completion is preserved, not falsely relabelled as evidence of recall. The previous-history panel is a first slice, not a full weakness recommendation engine.

## Verification
Fresh 96/96 unit/integration tests, typecheck, production build, and 9/9 targeted browser workflows pass. Coverage includes all 30 bundled and all 30 hosted-v4 lesson questions, invalid/duplicate attempts, append-only API helper, embedded Postgres migration guard, legacy-record preservation, mobile feedback gating, revision persistence, profile separation, existing completion and Studio provenance regressions. Follow-up FULL 47/47 browser suite PASS (5.3 minutes), including auth/origin, blocked storage, dark desktop/mobile, Studio and prior content workflows. Initial full run was 45/47 because auth Origin and two fresh-context page URLs were hard-coded to port3000 rather than the configured port3001. Updated those tests to use Playwright baseURL, retaining all assertions; full rerun passed. This remains local acceptance, not hosted acceptance.

## Exact next task
DAILY-02: author and validate five progressive evidence exercises per daily lesson; add persistent exercise attempts and explicit rubric review without awarding mastery. Extend schema with normalized versioned evidence/attempt relationships before hosted publication. Scenario, reflection and difficulty portions stay pending until exercised end to end.

## Follow-up implementation — supersedes earlier “pending” feature inventory

The30stable lesson pages now generate five progressive,35minute total evidence exercises; one distinct adult-only production-desk scenario; a separate two-role shared task; a five-lesson-group multi-session weekly brief; actual-low-review revision cards; five meaningful supported→transfer levels; seven persisted reflection answers; configurable120minute default plan, explicit checklist and resume note. Each submitted output links owned/shared workspace evidence+version. Rubric reviews score3criteria0–2 with observations; models are gated behind submission, all revisions preserved. No approved Studio asset is modified.

Standalone navigation now includes Test My Brain, Mistake library and Optional assistant. Brain saves ten lesson-grounded thinking prompts per session across seven modes. It draws only from completed/attempted/submitted lessons, uses actual mistakes/low reviews, recent windows, topic rotation and weakness/recency priority. Empty modes explain why no session exists. Saved answers reveal models and accept one honest self-recall rating; retries create new sessions. Reference pitfalls are labelled pedagogic examples; personal mistakes are dated/searchable with cause/detection/correction and incorrect/improved text.

### Honest remaining acceptance boundaries
- Practical/scenario/weekly briefs reuse loaded lesson objectives, assignment, steps and rubrics. They are functioning lesson-grounded workflows, **not150individually authored bespoke exercise exemplars or30independently reviewed scenario cases**. The reference mistake library uses a common evidence-checking pitfall mapped to each lesson, not a comprehensive domain-specific diagnostic encyclopedia.
- Existing advanced studies remain within their parent lesson, not separately converted daily pages. Weekly projects are usable authored briefs/submission workflows, not completed learner artifacts. Shared contributions save independently per profile; no new collaboration/notification engine is claimed.
- The legacy completion assessment remains separately labelled, unchanged for compatibility. It is not the new daily practical competency gate. New daily questions/exercises do not silently migrate historical completion into mastery.
- Brain has10mixed cognitive/open-response formats; no automatic natural-language correctness grader, calibrated age/difficulty model, mastery certification, enforced spaced-repetition calendar or proven learning efficacy. It prioritizes weaknesses/recency, offers honest recall ratings and next-session recommendations. Full item-level age/adaptive scheduling remains a refinement, not falsely certified by tests.
- Partial WorkCard answers and review form drafts are not auto-resumed; the explicit day resume-draft field, submitted work, reflections and checklist persist. Full autosave of every open form remains a refinement.
- Optional provider adapters exist, disabled by default. Gemini live use is blocked by current under18-client terms. OpenRouter activation/live verification requires eligible owner setup, not assumed keys/credits. No purchase/secret configuration occurred.
- Hosted010/011/012 schema is applied and existing learner progress fingerprint unchanged; new full hosted authenticated workflow verification remains separate from local browser/SQL tests.

### Fresh tests
105unit/integration tests, typecheck and production build PASS. FULL50/50browserPASS(5.8min), including all five exercises, rubric weakness, scenario gating/model reveal, shared/weekly submissions, seven reflections/resume,10questionBrain, personal mistake search, disabledAI/cross-origin denial, younger restrictions, prior Studio/approval/version/auth/content and desktop/mobile dark regressions. Initial new-browser failures were overly strict label locators (select options/textarea values enter label text); switched to accessible role+name selectors without dropping assertions. Earlier legacy checkbox test is scoped to the explicitly labelled legacy assessment to avoid counting the new session checklist.

## BRAIN-02 scheduling follow-up supersedes the earlier scheduling gap
Persisted item-level support-age/difficulty/retry scheduling is implemented and tested; it is no longer an open refinement. New receipts persist rated-at/due times, attempt/failure/streak and next difficulty by stable source/term/type identity. The UI exposes per-learner support settings, adaptive scaffolds, due queue and early-practice reasons; old scores remain intact.114unit/integration and FULL51browserPASS; hosted013 and rollback behavior/isolation checks pass. See BRAIN_ITEM_SCHEDULING.md. Broader advanced-study day conversion/bespoke authoring/all-form drafts/fresh authenticated hosted UI acceptance remain separate; empirical age calibration is not claimed or required to call this explicit scheduling feature implemented.
