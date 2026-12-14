# Database schema and storage status

## Applied cloud foundation
| Table | Relationships | Client access |
|---|---|---|
| profiles | id → auth.users | own id only |
| learners | guardian_id → profiles, unique guardian/track | guardian only |
| learning_stages | ordered, ids 1–12 | authenticated read; no client writes |
| lessons | stage_id → learning_stages | authenticated read of published only; no client writes |
| animation_projects | owner_id → profiles | owner creates/updates; owner and members read |
| project_members | project_id → animation_projects, user_id → profiles | owner manages membership; members read |

`project_access(uuid, boolean)` is a stable security-definer membership check with a fixed search path and execution restricted to authenticated users. Project owner identity cannot be reassigned through ordinary client updates. All six tables have RLS enabled. Structural verification returned 9 policies, 0 anonymous policies and a private storage bucket.

## Applied Storage foundation
`academy-private`, private, max 41,943,040 bytes. Paths must begin with the uploader’s authenticated UUID. Read and insert policies are owner-prefix only. There are no overwrite/delete policies, no public URLs and no shared-file grant yet. No media has been uploaded to Supabase by this application.

## Not implemented in the running frontend
The application presently uses localStorage for metadata and IndexedDB for media. The browser does not call Supabase. The provisioned tables are not a claim of functional learner authentication, RLS-tested end-to-end privacy or cloud persistence. Live cross-user policy tests and invitation provisioning remain open.

## Expanded normalized schema design (not applied)
`docs/design/full-cloud-schema-draft.sql` proposes relational tables for assignments, submissions, assessments/results, progress, notes, achievements, resources and workspace projects; production projects, members, series, seasons, episodes, characters/versions/references, scripts/revisions, scenes/cast, storyboards/panels, prompts/versions, media/audio/final-video assets, assembly clips, tasks, quality checks and publishing records.

It includes composite project-scoped foreign keys, version immutability triggers and an eleven-item episode quality gate. It is **not a validated production migration**. Remaining review includes every cross-project reference, reviewer privileges, immutable file linkage, reliable server grading, child permissions, membership revocation and concurrent revision handling. Convert the missing design elements into incremental migrations rather than replaying its initial foundation.

## Browser-preview records
`RecordData` has a stable UUID, module kind, title, project/episode/character references, status, timestamps, version, history snapshots and module-specific fields. `StoredFile` contains only a file identifier, name, MIME and byte size. Files themselves are stored as blobs in IndexedDB, never JSON/base64 inside metadata.

This adapter is a local working model, **not** the required final relational persistence layer. Personal/shared are organizational labels locally, not access-control boundaries. Approved revisions reject updates in application logic; cloud-level enforcement awaits the reviewed production migrations and adapter.

## AUTH-01 incremental cloud checkpoint (2026-12-14)
Applied migrations after foundation (live versions → repository files):
- `20261214142642 cloud_adapter` → `202612140002_cloud_adapter.sql`
- `20261214142823 qualify_project_asset_scope` → `202612140003_qualify_project_asset_scope.sql`
- `20261214142926 owner_upsert_visibility` → `202612140004_owner_upsert_visibility.sql`

No foundation tables/data replaced. `animation_projects.document` holds the existing project payload; new `studio_records` holds other existing module payloads, preserving stable UUIDs and full historical snapshots. Relational owner/project/learner columns enforce scopes. `learners.progress` stores independent track progress, self-assessment answers/reflections, dates/time and optional supplemental fields. `profiles.sync_revision/last_operation` implement atomic account save CAS and last-operation retry deduplication. Snapshot reads use one SQL statement. Saves do not delete omitted records. Triggers enforce identity, preserved revisions, approved originals, episode QC and HTTPS publishing URLs.

RLS grants account-owned writes only, project-member reads for non-private project records, guardian-only learner state. Both learners share the guardian authentication session; switching tracks is not separate user authentication. Cross-account shared editing and member-management UI remain unimplemented (authorized shared records are read-only/exportable). Storage retains owner-prefix files and adds project-scoped read/owner-upload policies; application uploads currently use owner prefixes. Moving an existing owner-prefix attachment into a cross-account shared project does NOT grant binary access automatically.

Live SQL tests in `supabase/tests-cloud.sql` and `supabase/tests-document-guards.sql` passed with all fixtures rolled back, including denied cross-account/anonymous reads, self-role escalation, unauthorized prefix uploads, viewer writes, revoked membership, stale saves, deduplicated retries, immutable approval and QC guards. Storage tests use object metadata under real roles, NOT a completed Storage HTTP upload/playback test.

This compatibility adapter is **not the fully normalized schema in the unapplied design draft**. Separate seasons, panel/scene relationship constraints, dedicated learning-domain tables, secure grading and full shared editing remain open. Do not mark those original stories completed.


### 2026-12-14 activation follow-up
Authenticated `/app` now runs real bounded cloud/storage readiness checks rather than a manual release flag. A tiny private diagnostic file is retained per account; learning documents are round-tripped without content changes. No curriculum/schema migration is required. See docs/TEST_REPORT.md for evidence and remaining recovery/cross-device acceptance limitations.


## Curriculum increment 1 — 2026-12-14
No schema/migration or learner-data mutation executed. Existing `learning_stages`/`lessons` retain IDs and authenticated published-read RLS; the frontend still uses bundled content pending CURR-EXP-02. Optional `learners.progress.practiceEvidence` maps workshop ID to Submitted workspace record ID/version/title/owner/lesson/date and explicit self-assessed review. Existing JSONB cloud adapter round-trips this extension; unit import/round-trip preservation tested, live new-evidence cross-device test remains open. No competency certification inferred.
