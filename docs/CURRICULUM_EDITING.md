# Database curriculum delivery and trusted editorial workflow

## Runtime boundary
Hosted `/app` keeps the existing authenticated account/readiness and cloud-save paths, then requests `/api/curriculum`. The route validates the user with Supabase, calls the security-invoker `read_published_curriculum()` RPC, validates all teaching fields, stage/lesson identities, versions, HTTPS readings, video IDs, workshop charts and the ordered prerequisite graph, then returns a private/no-store catalog. Published ordering supplies Next/Previous; stable day labels and lesson IDs are not array indices. Roadmap, lesson content, workspace lesson choices, glossary and curriculum export use that catalog. There is no silent bundled fallback on database failure. Loading, no published lessons, error and retry are explicit; cloud work can still be exported from the existing toolbar while content is unavailable. The local `/` preview is deliberately bundled and does not impersonate database delivery.

## Schema
Use the existing `learning_stages` and `lessons` tables. Stages now store their complete display content; lessons retain stable identity and current published projection, structured prerequisite IDs and revision number. `lesson_versions` holds append-only draft/published documents and their order/prerequisites. Publication is atomic; changing a draft does not change what learners see. Historical versions are retained. Publishing rejects missing/out-of-order/cyclic prerequisites, duplicate day labels, changed existing day labels and stale publication versions. The schema does not enforce prerequisite completion as a new learner lock: prerequisites guide study, and existing progress is not invalidated.

Anon has no curriculum table or RPC rights. Authenticated learners have SELECT only on stage/lesson tables, with the existing published-only lesson RLS, and execution only on the published reader. They have **no** access to revision history/drafts or editorial functions. Broad default TRUNCATE/write privileges were explicitly revoked; RLS alone does not protect TRUNCATE. No frontend service-role key, account editor role or child editor privilege is added.

## Initial import (already applied on the authorized project)
Repository schema: `supabase/migrations/202612140005_curriculum_versions.sql`.
Offline initial seed: `supabase/seeds/curriculum-v1.sql`.
Validated source snapshot: `content/curriculum-v1.json`.
Generate deterministically with `npm run curriculum:export`; inspect diff before publication.
The initial import refuses to run if curriculum already exists; do not replay it over editorial work.

Live Supabase migration `20261214164923 curriculum_versions_and_initial_publication` applied the reviewed schema plus thirty lesson/twelve stage snapshot. Because the connector accepts SQL but not local file upload, bootstrap fetched only public repository artifacts from immutable commit `57758ae7c8910eb74c92ff98db8d279cd67823cd` via GitHub's contents API, verified SHA256 before executing/importing, and never transmitted user data or credentials. Schema SHA256: `43b51b0f32ea3ebfc0835e5f34bcd65940cb834b673277a95133059e4501e7fd`; snapshot (including newline): `0012a0f7fbb55423636cf4f2ee7421d73c02ba24c357ec30a8c23606fed5989b`. The HTTP extension resides in non-exposed `curriculum_transport`; schema usage was denied to PUBLIC/anon/authenticated and tested. It is not a learner API or part of normal lesson reads. New installations can apply the local schema and seed directly without HTTP.

## Add or edit a lesson
Editing is a trusted repository/migration workflow, not a learner form. This intentionally avoids guessing an editor account or granting a guardian global curriculum administration.

1. Export the **current published** catalog from Academy Settings (curriculum export). For initial editing, the committed v1 snapshot is also a baseline. Do not export learner data for this purpose.
2. Save a proposed complete lesson document as a separate JSON file. Preserve `id` and `day` for an existing lesson. Keep an actual full teaching structure, age-differentiated assignments and verified resources; a title-only document fails validation.
3. Obtain the latest revision number through trusted SQL: `select revision, published_at from public.lesson_versions where lesson_id = 'day-1' order by revision desc;`. A newer draft can exist beyond the published baseline. Do not query learner tables.
4. Validate and generate a **draft-only**, reviewable SQL file; the command never opens a database connection and refuses to overwrite its output file:

   `npm run curriculum:edit -- --catalog content/curriculum-v1.json --lesson-file proposed-day-1.json --position 1 --expected-latest 1 --out proposed-draft.sql`

   Prerequisites default to the current baseline. Override with `--prerequisites '["day-1"]'` where appropriate. For a new lesson use a unique ID/day, position at the end of the current sequence, expected latest 0, and published prerequisites. The current helper deliberately refuses silent renumbering; inserting/reordering requires an explicitly reviewed position migration.
5. Inspect the generated SQL, content, sources and diff. Execute through authorized migration tooling. A stale published/latest revision fails rather than overwriting another editor's work. Ordinary learner APIs cannot execute these functions.
6. Review the stored draft through trusted tooling, run content tests and inspect visual examples. Publish in a separate reviewed transaction with `select public.publish_curriculum_revision('day-1', 2, 1);` (lesson ID, draft revision, expected current published revision). If one reviewed change should save-and-publish atomically, the helper's explicit `--publish` flag emits both operations. Never use it before editorial review.
7. Reload the authenticated Academy and verify published revision, navigation, glossary/workspace links and retained progress. Preserve the prior version; corrections create new drafts, not edits to immutable history. An exact repeat publication request is idempotent; trying to republish a historical revision over newer content fails.

Stages can be added/edited by reviewed SQL against `learning_stages`, with matching complete JSON content. Existing stage IDs and relations stay stable. The current schema still permits stages 1–12; a future dedicated environment/movement/feature stage requires a reviewed additive range-constraint migration, not renumbering existing stages.

## Evidence and limitations
Unit tests check lossless parity of every current lesson/stage, invalid content rejection, ordering/graph validation and non-destructive draft/add/publish SQL generation. Browser fixtures mount the real CloudAcademy/PublishedCurriculum/Academy components with intercepted HTTP responses; they prove database-catalog use, state/error/retry behaviour and progress preservation, **not live user sign-in**. Anonymous HTTP auth tests remain real server requests. Live SQL role tests and checksum-verified parity passed on the authorized database with draft/publication fixtures rolled back. Task 30's wider real recovery, second-device, media HTTP and hosted signed-in acceptance remain separate, unfinished checks.

## Repeatable PostgreSQL-to-delivery regression

`tests/curriculum-postgres.test.ts` now runs the real publication migration and exact SQL seed on an embedded PostgreSQL foundation fixture, changes authenticated/anonymous roles and passes the actual RPC output through the production response builder. It compares all full lesson documents by ID and explicit study order separately, tests draft/history/CAS/grants and proves existing learner/Studio fixtures unchanged. This does not claim full Supabase Auth/Storage or hosted signed-in browser acceptance.

## Supplemental publication bundle (prepared, NOT yet hosted)

`npx tsx scripts/export-supplements.ts` validates and exports `content/curriculum-v2.json` and `supabase/seeds/curriculum-v2.sql`. Apply reviewed migration `202612140006_published_supplements.sql` first. The trusted append-only operation attaches only the `supplements` field to each current lesson; it does not replace baseline teaching, IDs, day labels, order, prerequisites or progress. It refuses an unexpected editorial revision and runs atomically; identical replay changes zero lessons. Authenticated/anonymous callers cannot execute it. The embedded PostgreSQL regression verifies authenticated delivery, byte-equivalent original content fields, idempotence, denied learner execution and unchanged progress/Studio fixtures. This is not evidence of hosted publication. Verify live current/latest revisions before applying and then compare the authenticated reader against the bundle. No public HTTP fetch should be used without explicit review of immutable artifact identity and checksum.

### Hosted publication confirmed

The preceding "NOT yet hosted" checkpoint is superseded: `publish_reviewed_supplement_bundle_v2` succeeded through the authorized connector. It retrieved only the public schema and teaching bundle from immutable repository commit `722abd0bd818ce88e46f3cd2d601661f766f58e7`, required HTTP200 and SHA256 matches **before** executing/importing, and transmitted no learner data/credentials. Schema hash `81ea023dc1975e32e2790dfefcd7e95fe05c2aed2e4c8b45dc0e9c47d9c71dab`; bundle hash `4f6ca7e0617aebe2a30301d852b1a54073436d31b47b1108007266f665a31a71`. Hosted verification:30 lessons,19 revision2 documents,50 studies, all30 revision1 histories retained. Real signed-in `/api/curriculum` returned HTTP200,30lessons and50studies. No learner rows or original baseline teaching were rewritten by publication.

Local migration filename is now `202612140007_published_supplements.sql` to avoid a duplicate timestamp with the pre-existing household-review migration. The immutable publication artifact remains the original006 path at commit722abd0; its bytes are unchanged.
