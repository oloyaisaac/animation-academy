# Setup and deployment

## Current runtime
Node 22.22.3, npm 10.9.8. Lockfile records installed dependencies. Stack: Next.js 16.5.1, React 19, TypeScript, Tailwind CSS 4, Lucide icons. Supabase JS is installed for the forthcoming cloud adapter but is not used by the local UI.

1. `npm ci`
2. `npm run dev` (binds 0.0.0.0:3000), or `npm run build && npm run start`.
3. Browser-local mode requires **no credentials**. `.env.example` is a placeholder for the later cloud integration.

The development origin list permits local browser testing and the Arena `*.e2b.app` preview. Production preview uses `next start`, not a watcher. Do not run a build while the dev server is rebuilding the same `.next` directory.

## Supabase provisioned resources
- Dedicated project: `animation-academy`, ref `wqzuukeolaayqljaskqb`.
- Free plan, eu-north-1; no unrelated projects modified.
- Migration `academy_foundation` applied successfully on 2026-12-14. Corresponding SQL: `supabase/migrations/202612140001_foundation.sql`.
- Six foundation tables; RLS enabled on all six. 9 public-schema policies; no anonymous public-schema policies.
- Private `academy-private` bucket; 40 MB per object and MIME allowlist; owner-prefix upload/read only; no overwrite/delete policy.
- Public signup disabled; email confirmation enabled; phone and anonymous access disabled. No learner accounts created or emails sent.
- No API keys or database passwords stored in the repository, application or environment files.

### Required before cloud use
Implement invitation-controlled adult authentication and guardian-managed learner profiles. Obtain the intended adult account identity only when needed for invitations. Do not infer an invitation recipient from unrelated services. Add a publishable/anon key and URL through secure environment configuration; never use a service-role key in browser code. Add auth redirect URLs after the production URL is confirmed. Apply incremental reviewed Studio migrations, seed structured content, implement an authenticated adapter, test ownership and shared access with two real test accounts, and verify private downloads and session expiry.

`docs/design/full-cloud-schema-draft.sql` starts from an empty schema and **must not be applied wholesale** over the foundation. Convert only the missing objects into subsequent incremental migrations, and complete a security review first.

## Browser testing in the restricted sandbox
`@sparticuz/chromium` supplies Chromium and Linux runtime libraries through npm. `scripts/browser-setup.mjs` extracts its bundled runtime libraries into the temporary directory. No browser download from a blocked CDN is needed. `npm run test:e2e` targets a running production server at port 3000. Test output and temporary files are ignored.

For ordinary local work, an installed Playwright browser can replace the bundled executable configuration. The current tests are Chromium/Linux-specific; Safari/iOS have not been tested.

## Hosting
Vercel project `animation-academy` (`prj_QLQqAQrxgpS2bRSoh7IcLID2vEch`) was created under the authorized Hobby team. Git repository linked. Default Vercel authentication protection retained (`all_except_custom_domains`), but verification found it did NOT protect the generated production alias. Hosted builds now fail closed with an application-level private-setup screen until real learner authentication exists. Do not assume the Hobby default provides complete protection.

Deploy the current Arena branch only; do not switch to or push main. Production verification status and exact URLs are recorded in `AGENT_STATE.md` and `docs/COMPLETION_REPORT.md`. Do not disable protection to obtain an unauthenticated verification result.

## Backup
Export metadata from Settings, and download originals individually. Clearing browser data deletes the local metadata and IndexedDB files. There is currently no complete backup/restore workflow or cloud replication. Keep your original media outside the application as well.

## Default dark appearance
The existing Academy/Studio now uses centralized semantic tokens (`src/app/theme.css`). Dark is the server and first-paint default. Settings retains optional Light/Dark choices, persisted independently in `animation-academy-theme`. Existing learner records and IndexedDB media are unchanged. Legacy automatically saved light values are treated as the old default; choose Light in Settings to opt in again. No extra environment variables or services are required. Hosted builds remain locked until real authentication is ready.

## AUTH-01 gated cloud setup
Server-mediated Supabase uses `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (the latter accepts a publishable key). Vercel production/preview values have been configured with a publishable—not service-role—key. HttpOnly/SameSite cookies hold Supabase sessions; no password is persisted by application code. Server routes verify `auth.getUser()` and use the user's JWT/RLS, not admin credentials. Proxy refreshes protected-page session cookies. APIs reject cross-origin writes and have no-store responses.

Routes: `/login`, `/register`, `/forgot-password`, `/reset-password`, `/auth/callback`, `/account`, protected `/app`. Confirmation and recovery use PKCE; open links in the browser that requested them. Auth config now enables email signup, keeps email confirmation required and refresh rotation enabled, and allows exact production callback URLs. No email was sent to an inferred address. Custom SMTP is **not configured**; configure it securely in the Supabase dashboard (never paste credentials into chat/repository), or approve a controlled test recipient supported by the default mail service. Email delivery and rate limits must be tested.

`CLOUD_AUTH_VERIFIED` stays unset/false. DO NOT set it just to bypass the private-setup gate. Enable only after live signup/confirmation/login/logout/recovery/reset/session refresh, authenticated import/Storage, cross-device persistence and hosted security acceptance. Root hosted gate remains intact; account setup links do not expose learner content.

Current explicit limits: cloud media uploads through Vercel proxy are **4 MB each**, even though the private bucket/local preview allow 40 MB. Larger files fail before transfer and originals remain local. Resumable/signed direct uploads must be implemented/tested before claiming 40 MB cloud video support. API state saves are limited to 3 MB to stay below the deployment request cap. Record limit 5,000. Failed/uncertain saves retain the same operation ID for safe retry; stale revision conflicts require export/reload, not silent overwrite. Unsaved edits are held in memory with a before-unload warning and JSON export—not a durable offline outbox.

Local import: review account/track destination, counts, titles, histories and conflicts; verify referenced current/historical blobs, upload immutable IDs with byte-for-byte read-back, then atomic record/progress save and database read-back. Existing nonempty cloud progress conflicts block replacement. Local originals are never removed. JSON backups contain metadata only; download original binary files individually. There is deliberately no automatic local cleanup.

Email blocker verified against official Supabase documentation on 2026-12-14: https://supabase.com/docs/guides/auth/auth-smtp . The default sender only delivers to project-organization team addresses, currently 2 messages/hour, and is not intended for production. Custom SMTP is required for arbitrary user email signup/recovery. Do not disable confirmation to bypass this. Choose/configure an email provider securely; do not send SMTP credentials in chat. An explicitly approved team-member address can support limited preliminary testing but does not resolve production delivery.

### Secure SMTP activation step
Open https://supabase.com/dashboard/project/wqzuukeolaayqljaskqb/auth/smtp . Configure the chosen transactional provider’s SMTP host, port, username, password and verified sender directly in the dashboard, never in chat or Git. The connected Gmail mailbox is not a reusable SMTP credential. The current Supabase connector cannot write SMTP fields. After saving, report that setup is ready so delivery and account-flow verification can proceed with the controlled recipient already approved in conversation. No confirmation bypass or gate activation is needed for this setup.


### 2026-12-14 activation follow-up
Authenticated `/app` now runs real bounded cloud/storage readiness checks rather than a manual release flag. A tiny private diagnostic file is retained per account; learning documents are round-tripped without content changes. No curriculum/schema migration is required. See docs/TEST_REPORT.md for evidence and remaining recovery/cross-device acceptance limitations.


## Curriculum expansion checkpoint (2026-12-14)
30 authored lessons: 24 preserved introductions and six Stage 1 foundation workshops. In Learning roadmap / Daily lessons choose Days 25–30, or follow Next after Day 2; display labels are stable IDs, not mandatory calendar days. New workshops require a Submitted project for that lesson in My workspace or Shared workspace, then selection in the lesson assessment. Self-assessed evidence is not mastery. Original records and Experimental promotion remain intact. Full audit, dated sources and remaining fifteen-subject scope are in docs/CURRICULUM_AUDIT.md, docs/CURRICULUM_RESEARCH_2026-12-14.md and docs/CURRICULUM_EXPANSION_SCOPE.md. Database content delivery and advanced courses remain open.
