# Daily lesson expansion — batch 01 audit and evidence

Recorded 2026-12-14. This is an incremental implementation, **not completion of the full request**.

## Inspection and counting rules

Inspected requirements/PRD history, all 30 core lesson structures/order, 50 published advanced-study entries, foundation workshops, lesson rendering, resources, supplemental catalog/storage, question/attempt creation, exercise/scenario/shared/weekly/revision briefs, evidence and completion/history guards. Structural inventory is not a full prose-quality review. **3 days reviewed in depth and expanded; 77 still require full editorial review/expansion.** The 30 core entries include six foundation workshops; these are not an extra six. Advanced days retain parent database IDs but have independent study scope. Therefore coverage is 3/80, not 3/30 or 3/86.

Revision sessions are dynamically assigned from saved low-rated submissions, not a finite authored-day list. They are additional to the 80-day catalog. All still need distinct independent revision scenarios; none are counted as fully expanded. Current weakness-driven revision evidence/append-only history is retained. The new packs give concrete symptom-based repair activities, but do not implement new revision-day scheduling or unique scenarios for every future revision session.

## First batch delivered

- `day-1`, `day-2`, `foundation-weight`: each has three introductory paragraphs, prerequisites/outcomes, four explained concepts (meaning, analogy, purpose, mechanics, example, practice, mistake, success evidence), eight-step paper demonstration, troubleshooting, original poor/improved worked case, 7/7/8 vocabulary entries with examples, two relevant video selections, five progressive exercises totalling 35 minutes, a genuinely distinct constrained scenario, a younger-participant shared task and symptom-based revision guidance.
- Existing recall/vocabulary questions retain their saved IDs and source grounding. Three reasoning questions per expanded day are newly authored (explanation/application/comparison); total five questions per day. The other 77 days still use the earlier derived question templates; their presence is not a claim of teaching quality.
- Three independent scenarios concern notice readability under a frame budget, recognising a flexible pod under a four-drawing limit, and resolving a fixed-cue weight review without changing gravity. Scenario models remain behind existing evidence-backed submission. Same stable `scenario`, `exercise-1`…`exercise-5`, `shared` and weekly targets. Historical attempts retain captured prompt/model/criteria. No completion, competency, progress, AI, Brain, authentication or approved-asset logic changed.
- One multi-session project is improved at `foundation-weight`: an original parcel-arrival scene combining the first three lessons, explicit materials/24-frame output/milestones/contributing lessons/viewer feedback/A-B evidence and rubric. Weekly projects on other days retain their earlier generic briefs and remain open. The displayed day timing is still configurable; long video selections and full notes can be split across sessions rather than pretending everything fits a two-hour day.

## Videos — what was actually verified

Six lesson-video placements use **five distinct videos**, not six unique videos. Every expanded day has a different pair. Squash/stretch is intentionally revisited for weight/material analysis with a new watch task and a warning about informal mass language. No unrelated filler. Actual YouTube pages were retrieved: public visibility, title, creator, duration, and relevant transcript content. This proves link/metadata/relevance review, **not regional playability, embedded streaming, caption accuracy or full audiovisual review**. Local browser checks verified links/embeds render but did not play third-party streams. Paper demonstrations work without streaming or accounts.

| Day | Video title · creator | Duration | URL | Focus |
|---|---|---|---|---|
| day-1 | 9. Timing · AlanBeckerTutorials | 02:42 | https://www.youtube.com/watch?v=BarOk2p38LQ | slots, drawings, ones/twos |
| day-1 | 4. Straight Ahead & Pose to Pose · AlanBeckerTutorials | 03:10 | https://www.youtube.com/watch?v=v8quCbt4C-c | planning endpoints before filling pictures |
| day-2 | 1. Squash & Stretch · AlanBeckerTutorials | 02:36 | https://www.youtube.com/watch?v=haa7n3UGyDc | deformation without swelling |
| day-2 | 6. Slow In & Slow Out · AlanBeckerTutorials | 02:09 | https://www.youtube.com/watch?v=fQBFsTqbKhY | close peak spacing; do not ease into floor contact |
| foundation-weight | 1. Squash & Stretch · AlanBeckerTutorials | 02:36 | https://www.youtube.com/watch?v=haa7n3UGyDc | revisit material cues, not a mass/acceleration law |
| foundation-weight | Maya Animation Tutorial for Beginners - Bouncing Balls, Heavy and Light HD · Edge-CGI; tutorial by Misterh3D | 24:33 | https://www.youtube.com/watch?v=9tr_9ZZ-z2g | block/play/revise workflow; legacy 2014 UI, no purchase required |

The third day has a workflow video; the first two have concept/planning demonstrations rather than application-button tutorials. All three have a complete numbered paper workflow; no claims of verified current Maya menus. Maya version is unidentified and explicitly not required. Intro principles videos contain some cartoon impact/projectile examples: instructions direct learners to harmless dots/balls, not real fighting. Relevance does not imply endorsement of promotional links. Verification date: 2026-12-14.

**Two-video exceptions: exactly the 77 pending catalog entries below.** They retain whatever earlier media they had (often one shared principles video or none); no pair verification is claimed for them. Every dynamic revision day also remains an exception.

## Delivery and preservation boundary

The public bundled Academy renders the three new packs. `Lesson.beginner` is additive/versioned/validated and is included in catalog serialization and draft publication. `advancedDayLesson` explicitly strips a parent's pack to avoid unrelated inherited teaching. Historical v1–v4 artifacts are untouched. `content/curriculum-v5-batch01.json` adds only `beginner` to three v4 lessons and increments those three revisions; order, IDs, prerequisites, all legacy lesson fields and the other 27 entries remain unchanged. `scripts/beginner-batch.ts` regenerates it and atomic `content/beginner-batch01.sql` through the existing conflict-checked editorial API. No schema migration is needed: content JSONB already supports the field. Hosted readers remain database-only; no bundled-content fallback was introduced.

**The SQL is generated and tested, not applied to hosted Supabase.** Existing publication revisions must match v4 or it fails rather than overwrite intervening edits. No live learner, identity, RLS, project or provider settings were mutated. A PGlite test executes actual draft/publication SQL, authenticated RPC and delivery decoding, compares all legacy fields and learner fixtures, and rejects stale replay. This is database integration evidence, not live production acceptance. Hosted publication and deployed private-reader/browser verification remain open.

## Verification

- `npm test`: **133 passed** (including three new pack/validation/Postgres tests).
- `npm run typecheck`: PASS.
- `npm run build`: PASS.
- Production-server Playwright on port 3008: **5 passed** (new three-day mobile content/media/scenario gate test, existing foundation navigation/evidence/profile tests, daily question feedback/revision persistence). No horizontal overflow at 390px; no automatic completion. Full browser suite not rerun in this increment.
- Scenario model gate was inspected and absence before submission checked in browser; existing work-submission guards unchanged. Streaming not tested.
- Prettier on all changed runtime/content/test scripts and `git diff --check`: PASS. No lint script exists.

## Remaining batches

Continue in recommended order with pendulum/jump/overlap/staging/walk; then styles, story, design, boards, production and the 50 advanced days. For each: inspect actual topic, author teaching and five concrete exercises, research two relevant videos, test distinct scenario and withheld guidance, validate save/publication, and update this ledger truthfully. Full course, all dynamic revision scenarios, all weekly progression, live publication and human acceptance remain open. Do not replace pending lessons with repeated templates to increase the completion count.

## Exact catalog inventory

“Pending” means not yet fully reviewed/expanded to this request, not that existing content is absent.

| Study ID | Title | Status |
|---|---|---|
| day-1 | What makes a picture move? | Expanded batch01; hosted publication open |
| day-2 | A bouncing ball that feels alive | Expanded batch01; hosted publication open |
| foundation-weight | Falling objects: gravity, weight and impact | Expanded batch01; hosted publication open |
| foundation-pendulum | Pendulums, arcs and slow in / slow out | Pending; two-video pair not verified |
| foundation-jump | Anticipation, balance, jump and landing | Pending; two-video pair not verified |
| foundation-overlap | Follow-through, overlap and secondary action | Pending; two-video pair not verified |
| foundation-staging | Staging, solid form, exaggeration and appeal | Pending; two-video pair not verified |
| foundation-walk | A first walk cycle: contacts, passing and looping | Pending; two-video pair not verified |
| day-3 | A world of animation styles | Pending; two-video pair not verified |
| day-4 | Study the method, not the character | Pending; two-video pair not verified |
| day-5 | A character wants something | Pending; two-video pair not verified |
| day-6 | Write a short episode script | Pending; two-video pair not verified |
| day-7 | A silhouette with personality | Pending; two-video pair not verified |
| day-8 | Build your first character bible | Pending; two-video pair not verified |
| day-9 | Tell the story in six panels | Pending; two-video pair not verified |
| day-10 | Continuity and the timed animatic | Pending; two-video pair not verified |
| day-11 | Write a controllable image prompt | Pending; two-video pair not verified |
| day-12 | Environments, references and selection | Pending; two-video pair not verified |
| day-13 | Define what must never change | Pending; two-video pair not verified |
| day-14 | Review twenty variations | Pending; two-video pair not verified |
| day-15 | Direct one simple motion | Pending; two-video pair not verified |
| day-16 | Select clips like an editor | Pending; two-video pair not verified |
| day-17 | Act before you animate | Pending; two-video pair not verified |
| day-18 | A clear two-character conversation | Pending; two-video pair not verified |
| day-19 | Build a 30–60 second episode | Pending; two-video pair not verified |
| day-20 | Export, subtitles and quality review | Pending; two-video pair not verified |
| day-21 | A repeatable production pipeline | Pending; two-video pair not verified |
| day-22 | Introduce Krita and Blender gradually | Pending; two-video pair not verified |
| day-23 | An original brand with clear ownership | Pending; two-video pair not verified |
| day-24 | Publish responsibly and plan ahead | Pending; two-video pair not verified |
| causal-concepts | Three concepts, one causal engine | Pending; two-video pair not verified |
| world-rules | Build a world with consequences, not just names | Pending; two-video pair not verified |
| scene-turns | Scenes that turn: dialogue, comedy and suspense | Pending; two-video pair not verified |
| structure-scale | Scale the story: episode, season and feature | Pending; two-video pair not verified |
| pilot-draft | Complete and revise an original pilot screenplay | Pending; two-video pair not verified |
| character-construction | Construction, silhouette and costume tests | Pending; two-video pair not verified |
| emotion-language | Eight emotions, one recognizable character | Pending; two-video pair not verified |
| character-performance | Acting sheets and a usable character bible | Pending; two-video pair not verified |
| boards-camera | Camera grammar and a complete readable sequence | Pending; two-video pair not verified |
| boards-animatic | Time the animatic and revise the rhythm | Pending; two-video pair not verified |
| image-production | From art brief to a production asset pack | Pending; two-video pair not verified |
| image-refinement | Refine composition and light without losing the brief | Pending; two-video pair not verified |
| environment-space | Perspective and a stage for the action | Pending; two-video pair not verified |
| environment-light | Lighting, reusable locations and continuity | Pending; two-video pair not verified |
| world-continuity | Keep the series world reusable across episodes | Pending; two-video pair not verified |
| identity-master | Lock the master before testing variation | Pending; two-video pair not verified |
| identity-review | Review twenty variants without inventing approval | Pending; two-video pair not verified |
| image-diagnosis | Diagnose image defects before retrying | Pending; two-video pair not verified |
| movement-mechanics | Plan everyday movement through clear key poses | Pending; two-video pair not verified |
| movement-cycles | Walk, run, jump and land: compare timing and loops | Pending; two-video pair not verified |
| cartoon-action | Fictional action silhouettes and safe cartoon impacts | Pending; two-video pair not verified |
| emotion-timing | Animate five emotional turns and reactions | Pending; two-video pair not verified |
| motion-direction | Write a motion brief with start, action and end | Pending; two-video pair not verified |
| video-plan | Choose a video workflow and budget a small test | Pending; two-video pair not verified |
| temporal-diagnosis | Find temporal artifacts and failed generation paths | Pending; two-video pair not verified |
| cartoon-chase | Stage a two-character slapstick chase with continuity | Pending; two-video pair not verified |
| motion-multishot | Direct continuity across a small multi-shot performance | Pending; two-video pair not verified |
| video-selection | Select and organize a usable multi-shot sequence | Pending; two-video pair not verified |
| voice-profiles | Three original voice identities and performance directions | Pending; two-video pair not verified |
| voice-recording | Record, select and edit consistent dialogue takes | Pending; two-video pair not verified |
| lip-sync-chart | Build a listening-led mouth chart and exposure sheet | Pending; two-video pair not verified |
| lip-sync-repair | Correct a two-character conversation by listening and watching | Pending; two-video pair not verified |
| sound-palette | Design the scene through sound, silence and safe foley | Pending; two-video pair not verified |
| sound-mix | Mix for clarity, sync and reliable playback | Pending; two-video pair not verified |
| editing-assembly | Build a causal rough cut and refine its rhythm | Pending; two-video pair not verified |
| editing-finish | Finish picture, sound, captions and a review export | Pending; two-video pair not verified |
| delivery-reframe | Reframe horizontal and vertical versions deliberately | Pending; two-video pair not verified |
| delivery-package | Package, inspect and hand off the final files | Pending; two-video pair not verified |
| feature-post | Assemble, finish and audit long-form continuity | Pending; two-video pair not verified |
| pipeline-handoffs | Run the existing Studio as a controlled production pipeline | Pending; two-video pair not verified |
| pipeline-restore | Version, schedule and rehearse a restore | Pending; two-video pair not verified |
| feature-development | Develop a feature argument before a feature schedule | Pending; two-video pair not verified |
| feature-preproduction | Build the feature package and test its production risks | Pending; two-video pair not verified |
| feature-production | Produce a feature through bounded scene and shot milestones | Pending; two-video pair not verified |
| feature-pathway | Keep the feature pathway separate and audit honestly | Pending; two-video pair not verified |
| krita-progression | Krita: drawing layers to a small animated scene | Pending; two-video pair not verified |
| blender-progression | Blender: primitives, materials, light and a first rig test | Pending; two-video pair not verified |
| business-rights | Own the original brand and document permissions | Pending; two-video pair not verified |
| business-release | Plan adult-managed distribution without revenue promises | Pending; two-video pair not verified |
| short-capstone | Original short-film capstone: prove the complete chain | Pending; two-video pair not verified |
