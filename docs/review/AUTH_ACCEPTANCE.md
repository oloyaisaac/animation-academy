# Owner-run signed-in acceptance (cloud + cross-device)

Status: **NOT RUN.** Nothing in this file has been observed by a human on a connected
Supabase project from this repository's automation. It is a procedure for the account
owner, plus an honest list of what is and is not proven locally.

Do not mark any row PASS from a test run, a deployment log, a SQL session, or an
agent's description. A row is PASS only when the owner did it in a browser and wrote
down what happened.

## Why this is still open

- The two remaining end-to-end failures in `tests/e2e/auth.spec.ts` are **environment**
  failures: without `NEXT_PUBLIC_SUPABASE_URL`/anon key the app answers
  `400 Cloud connection is not configured` where the test expects `401`. They are not
  evidence either way about a real signed-in session, and they must not be "fixed"
  by loosening the route.
- Hosted SQL checks (authenticated-role retrieval, RLS denial, unchanged learner
  fingerprints) prove database behaviour under a role. They do **not** prove a fresh
  browser sign-in, PKCE callback, session refresh, cross-device reload or file
  persistence.
- No agent in this repository has ever signed in as a real person. No credential,
  magic link or session token was solicited, stored or reused.

## What is proven locally (for contrast, not a substitute)

| Claim | Evidence | What it does not prove |
| --- | --- | --- |
| Auth routes reject anonymous callers | `tests/e2e/auth.spec.ts` (unauthenticated half), unit auth tests | a real account can sign in |
| Cloud transport handles conflict/failure paths | mocked transport tests | a real network, a real project |
| RLS policies deny cross-user reads | hosted SQL session (authenticated role) | a browser session, same-origin rules |
| Learner data survives publication | before/after fingerprints in the publication records | a reload in the owner's browser |

## Procedure (owner, in a real browser)

Use the deployed site (or `npm run start` behind a tunnel) with the project's own
Supabase configuration. Sign in with the existing account only. Do not create
replacement identities, do not paste credentials or magic-link URLs into chat, and
do not use real learner work as a throwaway fixture.

1. **Fresh sign-in (device A).** Open `/login`, request the sign-in link, open the
   newest email in the *same* browser profile. Record time to callback, any error
   text (sanitised), and whether you land on the Academy rather than a blank page.
2. **Existing work is intact.** Open a lesson you completed before, and one
   workspace record. Confirm title, version count and history match what you
   remember. If anything looks missing, stop — do not re-import or merge accounts.
3. **Save and reload.** Submit one small new workspace record (a photo of a
   numbered flipbook strip is enough). Reload the page. Confirm the record, its
   version number and its status survive.
4. **Second device (device B).** Sign in on a different browser or phone. Confirm
   the same record, the same progress counts and the same review history appear.
   Note the delay if you had to refresh.
5. **Cross-device write.** Add a reflection on device B, then reload device A.
   Confirm the change appears on A, or record the exact failure.
6. **Sign-out.** Sign out on both devices. Confirm `/learn`-style private routes and
   any cloud file URL now redirect or refuse, and that browser-local-only data is
   clearly labelled as local rather than cloud.
7. **File upload (if used).** Upload one small image on A, open it on B, then delete
   it and confirm the delete holds after reload.
8. **Wrong-account check.** While signed in as learner A, request a record owned by
   learner B (a sibling profile if one exists) through the API/network tab. Record
   the status code you actually saw. It must be a refusal, not an empty success.
9. **Export/backup.** Export browser-local data and confirm the file opens. Note
   that a local export is not a cloud backup.

## Record

| # | Step | Date | Device / browser | Result | Evidence (sanitised) | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Fresh sign-in | | | | | |
| 2 | Existing work intact | | | | | |
| 3 | Save + reload | | | | | |
| 4 | Second device read | | | | | |
| 5 | Cross-device write | | | | | |
| 6 | Sign-out blocks private routes | | | | | |
| 7 | File upload/delete | | | | | |
| 8 | Cross-account refusal | | | | | |
| 9 | Export opens | | | | | |

Allowed results: `PASS`, `CHANGES REQUIRED` (with the exact symptom and a retest
criterion), `BLOCKED` (with the exact blocker), or `NOT RUN`. Leave a row blank
rather than inferring it.

## Reporting back

Return the filled table plus sanitised error text. Never send passwords, tokens,
magic-link URLs, cookies or another learner's data. Anything that fails becomes a
code or configuration task, not a wording change in this document.
