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
