# Changelog
## 2026-12-14
- Inspected empty existing repository and current branch.
- Added requirements, master PRD and persistent execution documentation.
- Inspected Supabase/Vercel capabilities without modifying unrelated projects.
- Implemented responsive Next.js/TypeScript/Tailwind Academy and separate Studio, original SVG artwork, light/dark settings.
- Added 24 authored introductory daily lessons across 12 stages, track-specific assignments, 120-minute plan, self-review/knowledge/reflection completion, local progress/timer, glossary, source library and original text worksheets.
- Added local Studio CRUD for projects, series, character bibles/references, scripts, scenes/panels, prompts, media/audio, final-version metadata, tasks and publication records.
- Added preserved record revisions, approved-version lock/new draft, eleven-check episode gate, experimental assignment promotion and binary IndexedDB upload/download.
- Verified 1 actual YouTube video (Alan Becker, 24:03) and retrieved official Flow/Krita/Blender sources. Documented Flow 18+ restriction.
- Provisioned dedicated free Supabase project and applied six-table RLS foundation plus private 40 MB bucket; disabled public signup. Frontend cloud integration remains pending.
- Created protected Vercel project; hosting verification tracked separately.
- Passed 10 unit/content tests, 8 browser tests, TypeScript and production build. Recorded limits rather than claiming full acceptance.

- Added and passed hosted fail-closed gate unit test (10 unit tests total). Corrective Vercel deployment reached READY; fresh production-alias retrieval verified the private-setup screen. Full hosted learner authentication remains incomplete.

### UI-DARK-01 — default-dark design
- Centralized semantic dark/light palettes, layered charcoal surfaces, peach accent, status/input/focus/media tokens across Academy and Studio; original media colours preserved.
- Added prepaint dark fallback, independent persistent optional light preference, dark missing-page screen and themed private setup gate. Learner records, uploads, revision/QC rules and cloud boundary unchanged.
- Passed 15 unit tests, 16 browser tests, typecheck and production build; desktop/mobile surface audits and populated editor/history/task/error checks included. Hosted verification tracked below after deployment.

- Dark app commit bbd9086 deployed to production (READY); fresh external fetch verified private gate. Hosted visual/computed-style inspection remains blocked by sandbox network restrictions and is explicitly pending in PRD.

### AUTH-01 — gated server/cloud checkpoint
- Added Supabase server auth/session endpoints, dark account/recovery pages, HttpOnly cookie refresh and protected routes, guardian-managed learner nicknames.
- Applied additive cloud record/progress schema with RLS, atomic revision CAS/idempotent retry, preserved histories/approval/QC guards. Fixed policy issues found by live negative tests.
- Added private media proxy, server-confirmed save indicators and explicit additive local-import review/verification; originals never automatically deleted.
- Configured public project connection and confirmation-required signup/production callbacks. Privacy gate remains; live auth/email/cross-device/Storage verification not complete.
- Passed 23 unit tests, 20 browser tests (auth forms mocked; denial paths real), typecheck/build, live rolled-back SQL role matrix and document guards. Documented remaining 4MB cloud upload limit, non-durable offline edits, normalized domain/shared-editing gaps.
- Hardened local import detection for notes/reflections-only learner work and verified duplicate detection ignores added cloud-location metadata while upload retries still check original bytes. Unit suite now 23/23.

- Recorded user choice of custom SMTP and approved test recipient without publishing the address. Inspected connector capabilities; secure SMTP dashboard configuration remains an external prerequisite. No credentials requested or test emails sent in this follow-up.


## 2026-12-14 — Account activation lock follow-up
Replaced the static `CLOUD_AUTH_VERIFIED` lock at `/app` with bounded, authenticated server-side connection checks. Checks validate identity, bootstrap guardian profiles, CAS-save the unchanged server snapshot and independently read it back, verify a tiny private diagnostic file, and require anonymous database/file and public-file reads to be denied. Successful checks issue a 30-minute HttpOnly account/session-bound receipt; each API still validates authentication and RLS independently. Failures show the failing check and a retry action; no browser work is imported or deleted. Sign-out clears the receipt; refreshed sessions recheck as needed.

Fresh verification: 32/32 unit/protocol tests, TypeScript, production build, and 21/21 browser regressions passed. Protocol positives are mocked HTTP fixtures, not a claim of positive hosted account verification. Live metadata inspection found one confirmed account, no initialized learner records, private bucket and RLS enabled; no credentials or learner contents queried. User already demonstrated authenticated registration. Actual signed-in production checks run in the user's session after deployment; recovery and second-device acceptance remain incomplete. PR #2 is merged; follow-up remains on the mandated session branch.


Production deployment verified READY / PROMOTED: `dpl_9BozXneToE2j25mHZVxGmDidi9nA`, exact implementation SHA `de3e0370e10475eb52c1f042f08b664ce376d8f6`, alias `https://animation-academy-phi.vercel.app`. Hosted anonymous `/app` redirects to login. This verifies deployment/protection, not the user’s signed-in positive checks or recovery/cross-device acceptance.
