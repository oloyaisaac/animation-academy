# Curriculum structure

## Available teaching sequence
24 authored foundation lessons, two in each of twelve stages. This is **not** the complete requested master curriculum: stage projects will need additional sessions and explicit rubrics. Each lesson has a specific practical task and six actionable steps; they are not empty stage headings.

1. Fundamentals: frames/spacing, bouncing ball.
2. Styles: technique comparisons, educational production analysis.
3. Story: goals/obstacles/resolution, timed episode script.
4. Character: silhouette/personality, reference bible.
5. Storyboard: six-shot planning, continuity/animatic.
6. AI images: controlled prompts, environment selection.
7. Consistency: identity invariants, twenty-variation review plan.
8. AI video: single-motion shot briefs, clip selection.
9. Acting/audio: emotion poses, clear two-character dialogue.
10. Editing: rough cut, delivery/captions/QA.
11. Production: repeatable handoffs, introductory Krita/Blender.
12. Brand: original identity/rights ledger, responsible publishing.

Each day has a 120-minute schedule: 10 review, 25 concept, 20 demonstration, 15 examples, 35 practice, 10 reflection/assessment, 5 organization. Large stage deliverables are goals to build toward, not a promise that a beginner will finish an entire series in two sessions.

## Data model
Material is in `src/lib/curriculum.ts`, independent of UI. `stages` define stage ids, descriptions, topics and projects. `lessons` define day, stage, title, objectives, prerequisites, simple and detailed explanations, worked steps, terminology, assignments differentiated by track, shared work, knowledge check, practical criteria, reflection, reading, video where verified, research, submission instructions and next id. `schedule`, `videos` and `tools` have separate structures.

The reader includes an original timing/spacing diagram for Stage 1. Three original text worksheets can be downloaded. All illustrations and practice prompts are original, not redistributed cartoon assets. Famous cartoons appear only in educational discussion; episode-specific historical source verification is incomplete.

## Completion behaviour
Opening a lesson does not complete it. Completion requires the expected short-answer concept, all three practical self-review checks and a reflection of at least 20 characters. The expected concept is available as a hint. This is a **self-directed comprehension check**, not a secure graded examination. Real reviewer assessment, server grading, multiple independent questions and robust synonym acceptance remain to be implemented.

Progress is per browser-local track, with explicit completion ids, saved answers/reflections, logged study minutes and active dates. Active days are not misrepresented as a consecutive streak. No public score comparison is presented.

## Resource quality
One YouTube video is verified: AlanBeckerTutorials, “12 Principles of Animation (Official Full Series)”, 24:03. Use selected segments for Days 1–2; remaining days explicitly say no verified lesson-specific video is available and provide a partner demonstration fallback. Official no-cookie embeds are used, but live embedding was not fully tested on every network/device.

Krita, Blender and Flow official sources were retrieved. Some general reading links are broad and require better lesson-specific curation. Further AI alternatives, audio/music tools and commercial rights research remain open. No unverified free-credit promises are presented.

## Editorial next steps
Expand each topic into enough daily sessions for a complete beginner; cover all twelve principles explicitly, deepen style/history references, add worked image/shot examples, improve rubrics and assessments, verify lesson-specific videos for every stage, and provide larger original practice packs. Add content schema linting beyond the present structural tests and an authorized management workflow.


### 2026-12-14 activation follow-up
Authenticated `/app` now runs real bounded cloud/storage readiness checks rather than a manual release flag. A tiny private diagnostic file is retained per account; learning documents are round-tripped without content changes. No curriculum/schema migration is required. See docs/TEST_REPORT.md for evidence and remaining recovery/cross-device acceptance limitations.
