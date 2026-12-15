# Real hosted acceptance — publication, storage and household reviews

These are **real HTTPS requests**, not mocked browser responses or embedded SQL. Target: `https://animation-academy-phi.vercel.app` and its configured Supabase project `wqzuukeolaayqljaskqb`. The connector recorded service timestamps on2026-12-15; the session's task/checkpoint date is2026-12-14.

## Isolation and method

Two random isolated fixture accounts, owner `9cd395b0-050a-4e16-9d50-ccca17bc149c` and outsider `4db14672-3d2e-4a9d-9b58-509386420221`, were provisioned through trusted SQL in `auth.users`/`auth.identities`, with random passwords and non-deliverable `example.invalid` email addresses. Only these synthetic identities were confirmed. **No email was sent, no real learner account modified, no global signup/confirmation/security setting changed, no admin API key created.** This tests real password sign-in, not self-service registration/email recovery.

A restricted non-exposed `academy_acceptance` schema held transient passwords and HttpOnly cookie values while the test ran; PUBLIC/anon/authenticated privileges were revoked. They were never returned by the query or put in repository files. PostgreSQL's already-installed restricted HTTP extension called the deployed app's normal `/api/auth`, `/api/cloud`, `/api/readiness`, `/api/files` and `/api/curriculum` routes with real Origin/Cookie headers. Each sign-in produced real Supabase sessions and app HttpOnly cookies. The HTTP client timeout was increased from5seconds to45seconds after the first multi-step test transaction timed out; that transaction rolled back its local helper/results. Real HTTP side effects were not falsely described as rolled back.

## Observed results (21/21 passed before final deployment)

| Check | Result |
|---|---|
| Owner password sign-in |200; HttpOnly cookies|
| Outsider password sign-in |200; HttpOnly cookies|
| Authenticated cloud bootstrap |200; two learner tracks|
| Authenticated published curriculum |200;30lessons,50studies|
| Hosted readiness |200; authenticated session, profiles, independent save/read, private upload/read, anonymous/public denial all passed|
| Real private multipart text upload |200|
| Same immutable upload retry |200|
| Different bytes at same upload ID |400 rejected|
| Owner download |200; exact original bytes|
| Other signed-in account download |400 denied|
| Public storage URL |400 denied|
| Submitted workspace evidence + current lesson-rubric review save |200; cloud revision3|
| Independent cloud review read-back |200; same record and review|
| Other account records/reviews |200; empty, no owner data|
| Rewrite existing review history |400; append-only enforcement|
| Add review for nonexistent/stale version99 |400; current evidence required|
| Save stale cloud revision |409 CONFLICT|
| Anonymous cloud read |401|
| Anonymous file read |401|
| Independent second owner session password sign-in |200|
| Second session evidence/review retrieval |200; exact saved state|

The review intentionally says **Needs improvement**, with all criteria false and observations explicitly labeled synthetic. No learner competency, release approval, examiner role or separate reviewer permission was granted. The app's reviewer workflow is an append-only **household review**, not a professional certification service. Second-session HTTP persistence is not a claim that a physical second device or hosted browser GUI was manually tested. Local production-build Playwright tests cover the actual reviewer UI separately.

## Cleanup and final-deployment verification

To be appended after final deployment. Cleanup must remove the uploaded object through the Storage API first (never just delete a storage metadata row), delete only these fixture accounts' Studio/projects/learners/profiles, remove Auth fixtures/sessions and drop the restricted transient harness. Review-history deletion protection requires a short trusted transaction with its trigger restored before commit; never disable normal review protection for learners. Verify no fixture records, auth identities, sessions or storage objects remain. Do not treat successful testing as cleanup proof.

## Explicit limits

Krita GUI open/edit/save, email confirmation/recovery delivery, physical-device/browser hosted interaction, external examiner authorization and human educational review are not asserted by these HTTP results. No authenticated learner data was exported for testing.
