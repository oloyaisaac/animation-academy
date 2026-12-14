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
