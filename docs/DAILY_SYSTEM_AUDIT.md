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
