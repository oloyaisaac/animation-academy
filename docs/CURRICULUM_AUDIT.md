# Curriculum expansion audit — 2026-12-14

## Method and preservation contract
Read `prd.json`, requirement_file.md, all 24 `units` and their generated lesson fields in src/lib/curriculum.ts, Academy lesson/roadmap/resource/glossary/completion/workspace UI, Studio module records/promotion, cloud progress validation and SQL foundation/adapter relationships. This audit distinguishes an adequate **introductory exercise** from sufficient professional instruction. No learner records inspected or modified. Keep day-1…day-24, stage 1…12, saved answers/reflections, project UUIDs/history, and original glossary terms. New content never auto-completes prior or new work.

## Lesson-by-lesson findings (before this increment)
| ID | Actual teaching / exercise | Classification and gap |
|---|---|---|
| day-1 | Frames/FPS/timing/spacing; eight-panel dot flipbook | Adequate intro. No independent key/in-between comparison or acceleration study. |
| day-2 | Bounce keys, gravity spacing, squash/stretch, arcs; rigid/soft ball | Practical intro present. Anticipation/follow-through only mentioned; mass vs gravity needs clarification. |
| day-3 | Hand-drawn/digital/cut-out/anime/CGI/stop-motion/2.5D; six-style board | Useful exercise. Limited vs full animation and actual motion-graphics demonstrations insufficient. |
| day-4 | Tom and Jerry, Donald Duck, Dragon Ball Z, Boonie Bears production comparisons; hybrid plan | Analysis exercise present; named episode/era source checks absent. No licensed excerpts embedded. |
| day-5 | Goal/obstacle/choice/resolution; three outlines | Adequate introductory story exercise. Motivation, antagonist, arcs, theme insufficient. |
| day-6 | Scene heading/action/dialogue; timed 45-second script | Intro adequate. Three-act film/season structure, subplots and screenplay revision missing. |
| day-7 | Shape/silhouette/proportion/palette; three cast designs | Practical intro. Anatomy, colour psychology caveats, movement-friendly design insufficient. |
| day-8 | Turnaround/expression/identity rules; reference pack | Practical intro. Pose sheets, relationships and complete recurring-character bibles insufficient. |
| day-9 | Wide/medium/close, staging; six panels | Practical intro. OTS/ECU, lens perspective, angle and camera choices insufficient. |
| day-10 | Direction, 180 guideline, animatic; time panels | Practical intro. Worked editor procedure, shot lists and visual rhythm insufficient. |
| day-11 | Subject/action/environment/framing/light/style; controlled prompt comparison | Genuine exercise. Full template explanations, negative support, diagnosis and evaluation centre missing. |
| day-12 | Three environment briefs, ratios, references, selection | Practical planning present. Perspective, painting, parallax, world rules and reusable locations missing. |
| day-13 | Invariants/seeds/reference limits; identity checklist | Adequate intro, not a complete reference-conditioning workflow. |
| day-14 | Master comparison and 20-row review; preserve experiments | Useful project/rubric start. Correction demonstrations, angle/pose consistency practice insufficient. |
| day-15 | Text/image/reference video, one motion/camera, adult eligibility; five briefs | Useful intro. Body mechanics and progressive motion lessons missing. |
| day-16 | Identity/anatomy/start/end/handles/budget; clip selection | Useful review exercise. Worked iterative generation and continuity methods insufficient. |
| day-17 | Intention/gaze/pose/secondary action; emotion sheet | Practical intro. Facial/eye acting, interaction and timing course missing. |
| day-18 | Consent, recording, tracks, dialogue clarity, M/B/P closure; short mix | Real exercise. Phoneme/viseme charts, manual sync, noise/mix/master workflow insufficient. |
| day-19 | Timeline/cut/trim/rough cut, external editor; assemble episode | Practical task but no step-by-step editor onboarding. Tracks/import/split/J-L cuts/montage insufficient. |
| day-20 | Containers/codecs/captions/reframing/export review | Intro exercise. Compositing/masks/grading/chroma/advanced export missing. |
| day-21 | Handoffs/naming/dependencies/approval; three-episode plan | Adequate production overview. Scheduling/backup/collaboration practice insufficient. |
| day-22 | Krita/Blender capabilities, two keys/render; manual study | Exercise present, not a manual-tools course. Modelling/materials/rigging/lighting lessons missing. |
| day-23 | Original identity, permissions/rights ledger; brand bible | Useful intro. Licensing/merchandise/collaborations/business detail insufficient. |
| day-24 | Privacy/authorization/calendar/manual publishing; four-week strategy | Adequate safety intro. Analytics/platform terms/distribution/feature business insufficient. |

## Cross-cutting findings
- Completely missing dedicated courses: environment/world building; progressive body movement/cycles/cartoon choreography/interaction; feature-film development through release. Walk/run/climb/crawl/dance, safe fictional action and film-scale resource planning need actual lessons, not titles.
- Twelve principles: explicit practical bounce/spacing work exists; staging/secondary action appear later. Slow-in/out, overlap, exaggeration, solid drawing, appeal and straight-ahead/pose-to-pose lack focused demonstrations/assessment.
- Existing generated objectives, adult/young/shared assignments, research, three checks and reflections exist on all lessons, but many are generic. New workshops require topic-specific objectives, examples, rubrics and evidence. The single hinted concept question is self-directed, not secure grading.
- Resources: one verified video, broad Blender links on unrelated subjects, three tool entries, original worksheets. No beginner preparation area or searchable template centre. No pricing/age/region blanket assurance is justified.
- Glossary: existing searchable deduplicated terms have only short definitions. No category/detail/example/related-lesson/saved-term workflow. Expand in place; never replace original terms.
- Progress: independent adult/young completed IDs, answers/reflections/time/dates; opening does not complete. No competency evidence rubric, assignment completion ledger, shared milestone model or reviewer verification. Workspace records support attachments/status/revisions and experimental promotion; preserve these rather than a second project system.
- Database: learning_stages (1–12), lessons (stage FK, content JSONB, publication flag) exist with authenticated read RLS; reader currently imports bundled data. Cloud persists learner progress and Studio documents but not curriculum reads. Need versioned additive seed and validated DB reader, not a second lesson table.
- UI: lesson navigation indexes by day. Preserve old identifiers and use explicit recommended order for inserted workshops; don't silently reinterpret old completions as new competency.

## Target programme mapping (logical order, not replacement IDs)
Keep original stage IDs: 1 fundamentals, 2 styles, 3 story, 4 characters, 5 shots, 6 image/prompting, 7 consistency, 8 AI video, 9 acting/audio, 10 editing, 11 production/manual tools, 12 brand. Future dedicated IDs: 13 environments, 14 movement/action, 15 feature-film production. Intended teaching order 1–7, 13, 14, 9, 8, 10, 11, 15, 12. Publish stages only with checked lessons. UI must distinguish display order from identity. This meets the requested fifteen subject areas without relabelling stored stage relationships.

## Tracked increments
1. Six fundamentals workshops after day-2; original diagrams, meaningful assessment evidence, glossary enrichment and preservation tests.
2. Database content publication/read integration + learner evidence/skill/shared milestone model and privacy tests.
3. Before-you-start guide + verified beginner Kdenlive workflow; research Resolve hardware/terms (not recommended until verified). Tool matrix must mark pricing, age, region and unknowns separately; paper/local work always available.
4. Expanded style/story/character/camera lessons; original cast and pilot/storyboard/animatic project rubrics.
5. Prompt centre: searchable image/video/camera/acting/environment/voice/SFX/lip-sync templates, intent/parts/failures/improvement/adaptation, controlled before/after exercises and save to existing prompts records.
6. Dedicated environments/perspective/world bible and progressive movement/cycles/interactions/safe fictional choreography; no real fighting/injury demonstrations.
7. Acting/voice/phonemes/visemes/audio and directed video sequence; consent and 13-year-old offline alternatives throughout.
8. Substantial editing/compositing/delivery + staged Krita/Blender/pipeline work.
9. Feature concept/logline/treatment/script/arcs/runtime, film bible/animatic/asset/cast/budget/risk plan, scene/shot tracking, feature post, rights/release; staged original film production, never a short deadline promise.
10. Brand/business/licensing/responsible adult publishing, full categorized saved glossary, resource checks, all regressions and hosted acceptance.

A two-hour session is a suggested practice block, not a promise of mastery or finished feature production. All later increments remain open.
