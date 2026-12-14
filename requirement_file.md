# Animation Academy requirements
Recorded 2026-12-14. Source: user's master project prompt and mandatory Production Studio addendum.

Build Animation Academy — Learn. Create. Animate. for an adult beginner and a 13-year-old learning together for 120 minutes daily. Preserve separate progress, differentiated instruction, shared practice, submissions, feedback, private files, structured curriculum, and clear next actions.

## Required scope
- Twelve progressive stages covering fundamentals, styles, storytelling, characters, storyboards, AI images, consistency, AI video, acting/audio, editing, production, branding.
- Multiple substantive lessons per stage. Each daily lesson has all 25 requested instructional fields, research-backed references, mixed assessments, practical completion criteria and 120-minute activity plan.
- Verified video library, readings, tools with dated limits/rights/age/device information, glossary, worksheets and research library.
- Authenticated learner profiles; isolated progress, projects, submissions, files and notes; shared projects with explicit membership.
- Separate Production Studio: projects/series/seasons, versioned character bible and references, episodes/scripts/revisions, ordered scenes and storyboard panels, reusable versioned prompts, generated clips, audio, assembly metadata/final uploads, tasks/Kanban/timeline, quality gate, publishing records. No automatic publishing. No implied in-browser NLE.
- Relational Supabase/Postgres migrations, RLS, private Storage, protected curriculum, secure environment, Next.js/TypeScript/Tailwind, Vercel hosting.
- Tested auth, persistence, access control, uploads/downloads, navigation, responsive design and production URL.
- Persistent project files and truthful story statuses. Commit progress to current branch only. No purchases, destructive operations or publishing private information.

## Safety
Google Flow official help checked 2026-12-14 requires age 18+. Younger track must not use restricted accounts. Original creations only; study famous productions without redistributing copyrighted assets. No voice cloning without permission. No public learner comparisons or unnecessary personal data.

## Delivery rule
A browser-local preview is not a deployed, authenticated, cloud-backed academy. Pending requirements stay open in prd.json, the master source of truth. No completion claim without corresponding evidence.

## 2026-12-14 — Dark-first design update (UI-DARK-01)
Make the existing Academy and Production Studio deliberately charcoal/dark by default, without rebuilding the app or altering authentication, storage, curriculum or production workflows. Centralize background/surface/elevation/text/border/accent/status/input/focus/hover tokens. Audit every screen, overlay, form, empty/error state and private-setup page. Use one restrained accent, readable contrast and comfortable long-session reading. Keep light mode optional with explicit persisted preference; initialize the correct theme before paint without a white flash. Run all existing tests plus default/persistence tests, production build, desktop/mobile audits, and actual deployment verification. Preserve the hosted privacy gate.

## 2026-12-14 — AUTH-01 cloud continuation
Implement real email/password Supabase auth (registration, login/logout, session refresh, recovery/reset, account settings), guardian-controlled adult/young nicknames with independent learning data and shared authorized Studio work. Use existing foundation plus reviewed incremental migrations, RLS and private media. Persist all existing module records/history and learner progress; expose server-confirmed save/failure/retry with concurrency protection. Review local imports, preserve originals, detect duplicates/conflicts, verify files, export backups, never automatically delete local data. Test live authorization, cross-device persistence, media and hosted flows before enabling the authenticated hosted application. Preserve existing PRD and fail-closed gate until verified.

## AUTH-01 activation follow-up
The user has registered and reached the authenticated hosted release lock, then requested completion. Replace the indefinite manual flag with bounded real server-side account checks and automatic entry only on success. Verify account-state cloud round-trip without changing learner content, independent authenticated retrieval, private binary storage and denied anonymous/public access. Preserve all auth/RLS checks and local import safeguards. Show actual failure and retry, never a fake ongoing verification state. Do not request passwords/tokens or conflate connection readiness with full recovery/second-device acceptance.
