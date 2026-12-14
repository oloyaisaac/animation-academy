# Additive glossary expansion — 2026-12-14

## Existing-content audit

The original Glossary view derived definitions from actual lesson terms, deduplicated with a case-sensitive Map and offered text search. It had no category filter, saved-term state, lesson links, related-term navigation or detailed entries. Its last-write deduplication silently hid the story meaning of “Resolution” behind the pixel-dimension meaning. No lesson content or progress has been reset.

## Current increment

`buildGlossary` uses supplied published lessons, retaining all original definitions and lesson associations. Stable NFKC/case-normalized term IDs identify saved terms across sorting and title edits. Homonyms retain a list of original senses. The current catalog renders108 entries, including108 original term-specific detailed additions/enrichments with practical examples across18 configured topic categories. Every entry links only to currently present lesson IDs and related published terms; absent lesson links are labelled, not fabricated. Search includes definitions, additional senses, detail and examples. Saved-term reminders persist per learner and through ordinary state export/cloud serialization; they award no progress or competency.

Categories currently configured: fundamentals; timing/spacing; drawing/design; story/screenplay; character acting; backgrounds; world-building; storyboards/camera; prompt engineering; AI images; character consistency; motion/cycles; voice/dialogue; lip-sync; sound/music; AI video; editing/finishing; production/business. This is the current implementation taxonomy, not a claim that the original requested category naming has been independently reconciled.

Detailed new entries cover exposure, spacing chart, line of action, story beat, acting choice, value grouping, world rule, screen direction, prompt variable, image selection, identity anchor, contact pose, dialogue intention, viseme, room tone, temporal consistency, safe title area and chain of title. Examples use original gardener/bird/greenhouse studies, not copied franchise characters. Conceptual entries make no unverified vendor capability, price or rights guarantees.

## Explicit remaining work

All108 current entries now have bespoke term-specific detail and an original example, including the90 legacy entries that were contextual in the first increment. Every current entry has at least one related published term. Exact term searches take precedence over incidental mentions in other entries; otherwise search includes detail/examples and all original senses. This preserves the earlier exact-search contract and makes related-term navigation deterministic.

Task04 remains open for reconciling the precise requested category taxonomy and signed-in hosted saved-term acceptance. Future DB vocabulary without authored enrichment retains the original definition with explicitly labelled lesson context rather than silently receiving fabricated detail. Existing introductory lessons linked from advanced vocabulary are context, not claims that advanced teaching is complete.

## Verification

56 unit/integration tests PASS; typecheck and production build PASS; full30 browser tests PASS. Preservation test checks every original definition/sense and lesson association, no duplicate IDs/dangling related-term or lesson links and no input mutation. UI tests cover search, filter, saving/refresh, separate young state, actual lesson navigation and no completion credit. Existing workshop glossary search/accessibility contract preserved. Initial checks caught the Resolution homonym and an accessible-search-name regression; later full-detail search exposed two exact-search regressions (incidental detail mentions). All corrected before final passing suites. Source review of current AI/commercial services remains a later dedicated task, not inferred from glossary content.

## Exact category reconciliation

The renewed assignment supplied the exact18 categories. The runtime category registry now matches those names exactly, with dedicated Storyboarding/Cinematography,2D/3D,Production/Film business filters. A semantic adapter preserves existing editorial data and all stable term IDs/bookmarks. A regression asserts the exact requested category list and substantive coverage in every category. Earlier taxonomy caveats above are superseded; hosted signed-in saved-term acceptance remains unverified.
