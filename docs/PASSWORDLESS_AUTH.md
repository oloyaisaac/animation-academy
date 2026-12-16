## Email links selected instead of Google — current rollout decision

Owner chose the passwordless email alternative. Email address + “Email me a sign-in link” is now the primary entry, not hidden under an existing-account disclosure. Removed Google entry/linking actions from UI/API; no Google Cloud/billing/provider configuration is required. Public root remains device-only Academy, private routes/RLS/readiness/AI checks unchanged. Existing users only (`shouldCreateUser:false`): no replacement identities, account merges, DB migrations or data/configuration changes. New user enrolment is intentionally not implemented or implied.

130unit/integration + typecheck/build PASS; targeted11auth/draftbrowserPASS. New mocked real-SDK email OTP contract verifies PKCE, callback URL, create_user=false and no password; existing mock exchange/restore/refresh/signout coverage retained. Earlier full59browserPASS applies to preceding Google-entry runtime, not this final email-only delta. No lint script exists. No real email sent or session claimed in this increment. PR12 was externally merged; email-only follow-up requires its own reviewed release. Live delivery, exact Supabase redirect allowlist/email template, existing owner UUID/session persistence and production acceptance remain OPEN. Supabase email capability was previously verified enabled, not delivery. Preserve existing SMTP/confirmation/security settings; don't buy services or paste credentials into chat.

Owner acceptance after deployment: /login → existing account email → Email me a sign-in link → open newest email link in SAME browser. Check spam and avoid repeated sends due to provider rate limits. A generic “if account…” message is not delivery proof. Verify original learner work/account, refresh and sign-out. If callback/identity differs or work seems missing, stop; do not recreate/merge/import accounts. If delivery fails, diagnose sanitized error/configuration; do not claim unlimited/free email or disable verification. Local port3007 preview is available, but cross-origin development callback must be explicitly allowlisted before a live email test. Don't test from localhost on a remote user's machine.

This decision supersedes Google-required rollout instructions below; historical implementation/test records are retained, not rewritten as email-live proof.

# Passwordless entry and public learning

## Status and investigation

Implementation is locally tested, NOT deployed or live-OAuth accepted. Read-only hosted Auth `/settings` returned HTTP200 with `external.google=false`, `external.email=true`, `disable_signup=false`. No provider secret was read. Google Cloud client ownership, consent configuration, manual linking toggle, Site URL/redirect allowlist and email delivery have not been verified. No dashboard settings, users, identities, database data, RLS, dependencies or Vercel settings were changed.

The former password entry protected `/app`, `/account`, private cloud APIs, owner-scoped learner progress and versioned Studio/files. Ownership uses Supabase auth user UUIDs, not passwords: profiles reference auth.users, learners reference profiles, and projects/records/reviews/AI metadata retain owner/learner references. Removing the identity boundary would expose private work. Passwords are not necessary to maintain that boundary.

Selected architecture: public authored Academy at `/` using existing browser-local persistence; real Google OAuth through Supabase for `/app` and account-owned cloud state. `/` never loads private CloudAcademy state. Browser-local Studio/practice is device-only, not secure multi-user cloud storage or automatic backup. Published database curriculum API remains authenticated; public learning uses the bundled authored course/supplements. Do not claim the public bundle automatically tracks every later database editorial change.

## Access map

Without login: lessons, advanced studies, resources, glossary, deterministic daily practice, Test My Brain using local history, local progress and device-local Studio experiments/files. Anyone with access to that browser profile can see local work. Export backups privately. Do not use local mode on a shared device for sensitive records.

Authenticated: cross-device cloud sync, private account learner progress/submissions/reviews/mistakes/Brain sessions, cloud Studio projects/records/files, account settings, project membership and allowlisted AI. Account switching must not import local work automatically. Existing explicit import/review transport and cloud readiness guards remain in place. Optional AI remains independently authenticated/allowlisted/quota-controlled even if its navigation is visible locally.

## Implementation

- `src/app/page.tsx`: removes obsolete Vercel-wide lock; public local Academy plus explicit device-only notice and sign-in link.
- `src/components/AuthForm.tsx`: minimal Continue with Google entry, public-learning link, collapsed existing-account email-link recovery. No password fields or password creation. Legacy login/register/recovery/reset URLs show the same passwordless screen for compatibility.
- `src/app/api/auth/route.ts`: same-origin POST `google` starts real `signInWithOAuth`, checks public Google capability metadata first, requests account selection, stores PKCE verifier via server cookies. `linkGoogle` authenticates the existing owner then uses `linkIdentity`. `magiclink` uses `signInWithOtp` with `shouldCreateUser:false`; generic responses avoid enumerating accounts. Old register/login/recover/reset password actions are no longer supported. Existing profile/learner/sign-out actions remain.
- `src/app/auth/callback/route.ts`: exchanges authorization code using existing server Supabase SDK and cookie adapter; only fixed same-origin `/app` success and `/login?error=signin_failed` error redirects. No arbitrary `next`, provider details, code or tokens echoed. Existing email links also use this PKCE callback.
- `src/components/AccountPanel.tsx`: Connect Google to this account; removes reset-password link. Existing sign-out and nickname behavior retained.
- `src/proxy.ts` and `src/lib/cloud/server.ts` unchanged: verified getUser, secure-production/HTTP-only/SameSite=Lax cookies, refresh propagation and protected routes. Tokens are not stored by application code in localStorage. Existing readiness challenge still gates cloud entry after authentication.

No database migration or RLS relaxation is necessary. No email-based SQL account merge or owner UUID rewrite is implemented. Existing stored password credentials are not deleted; there is simply no application password flow. The hosted email provider must remain enabled for existing-account magic links; disabling password auth globally is a separate dashboard policy decision and was NOT performed.

## Exact dashboard setup (owner action, never paste credentials into chat/source)

Official references inspected:
- https://supabase.com/docs/guides/auth/social-login/auth-google
- https://supabase.com/docs/guides/auth/auth-identity-linking

### Google Cloud / Google Auth Platform

1. Use an owner-controlled Google Cloud project. Configure Branding, Audience and Data Access for Animation Academy. If the OAuth app remains in Testing, add the intended adult owner as a test user. Do not request Drive/Gmail/Calendar access: use only OpenID, email and profile scopes.
2. Clients → Create OAuth client ID → **Web application**.
3. Authorized JavaScript origin for production: `https://animation-academy-phi.vercel.app`. For controlled development add `http://localhost:3000` (and a different exact development origin only if actually used).
4. Authorized redirect URI: **`https://wqzuukeolaayqljaskqb.supabase.co/auth/v1/callback`**. This is the Google-to-Supabase callback, NOT the app callback. The development app using this hosted Supabase project uses this same broker callback. A separately self-hosted local Supabase instance instead needs its own callback, commonly `http://127.0.0.1:54321/auth/v1/callback`; no local instance is provisioned here.
5. Save client ID and secret directly in Supabase's provider dashboard. Neither belongs in repository files, chat, screenshots or NEXT_PUBLIC variables. No new application dependency or Google secret in Vercel is needed for this architecture.

### Supabase project wqzuukeolaayqljaskqb

1. Authentication → Sign In / Providers → Google: enter the Google Web client ID/secret securely, enable Google, Save. Leave nonce/email verification protections intact.
2. Authentication → URL Configuration:
   - Site URL: `https://animation-academy-phi.vercel.app`
   - Redirect URLs: `https://animation-academy-phi.vercel.app/auth/callback`
   - Controlled development: `http://localhost:3000/auth/callback`
   - If testing the Arena preview or port3006, add that exact browser-visible origin plus `/auth/callback`; localhost refers to the user's browser, NOT the sandbox. Use exact allowlists; do not broadly allow arbitrary Vercel/Arena previews. Client secrets must not be placed in preview code.
3. For explicit existing-owner linking, enable **Allow manual linking** in Authentication configuration. The application still requires the signed-in owner and successful Google authorization. If linking is disabled the app reports failure; it never creates a replacement identity itself.
4. Keep email sign-in enabled and verify delivery/rate limits and email redirect template behavior for existing-account magic links. The default PKCE code callback must reach the same browser that initiated the request.
5. Keep Confirm email enabled. Review Google's trusted/verified email handling and Supabase identity-linking policy before rollout. The app does not merge identities on an email typed into a form.

## Existing account preservation / owner procedure

Hosted baseline: 1 confirmed user with one email identity, 1 profile, 2 learners, 0 cloud projects and 0 Studio records. Existing learner progress was not reset; pre/post-local-test fingerprint matched (`63d3733f60d540ba04cb93026bde894d`). These counts say nothing about device-local files or backup copies, which are not inspected/deleted.

Safest migration:
1. Preserve the current signed-in session if available. Otherwise request a magic link for the existing confirmed account, in the same browser. This path cannot create a new user.
2. In Account settings choose Connect Google to this account; complete Google authorization. Verify that the original Supabase user UUID and learner records are unchanged before signing out. Do not post UUIDs, tokens or backups publicly.
3. Supabase also supports provider-side same-email linking. This is delegated to its trusted-provider/verified-email policy, not implemented as an application email merge. Manual authenticated linking is the safer explicit procedure, especially when emails differ.
4. If Google is already attached to a different Supabase user, or a different-email Google sign-in shows an empty workspace, STOP. Do not delete either account, rewrite ownership, automatically merge, or import over existing work. Recover the original identity first and plan any manual reconciliation separately.
5. Existing AI owner allowlists continue referencing the original UUID. A genuinely new Google user is not automatically allowlisted for AI.

## Verification evidence

- 129 unit/integration tests PASS, typecheck PASS, production build PASS.
- Full 59-browser suite PASS (5.8min); targeted auth/draft/identity/daily set16PASS.
- New mocked real-SDK PKCE/session tests: verifier/challenge, code exchange, HTTP-only secure cookie session, restored client, sign-out, expired-token refresh and failed refresh. Mock transport is NOT live Google authorization, real refresh-token acceptance or deployed session proof.
- Browser tests: public lesson entry/reload, passwordless legacy entry pages, generic email-link UI, Google errors/network failure, mocked redirect, cancelled callback/open-redirect denial, anonymous private API/page denial, same-origin guard/readiness. Existing Studio/learner/data/draft/dark/mobile regressions pass.
- Initial browser run10/12PASS: two alert locators also matched Next's route announcer. Scoped to visible paragraph alerts and reran successfully; assertions retained. New expiry mock initially used invalid JWT encoding; corrected only the mock signature then reran.
- `npm run lint` attempted: repository has no lint script/configured linter; command fails Missing script. No dependencies installed to invent a lint pass. Changed files pass Prettier and git diff --check.
- Runtime local Google start fails closed with a recoverable disabled-provider message and no redirect. Read-only hosted provider metadata confirms Google disabled. No email sent, Google account authorization attempted, or hosted identity/data changed.

## Deployment and remaining acceptance — OPEN

Not deployed in this increment: replacing the production sign-in while Google is disabled and live email recovery is unverified risks locking out the owner. Local preview runs port3006. Complete provider setup, then explicitly arrange reviewed deployment and owner acceptance. Do not mark AUTH-02 complete from mocks.

Required live checks on the deployed URL:
1. Signed out: public lessons/resources/local practice work; private APIs deny access and `/app`/`/account` lead to login.
2. Continue with Google shows real account selection and returns through the exact callback; cancel/denied/expired-code paths return a recoverable error.
3. Existing owner lands on the SAME UUID/profile, with original progress/assets; never infer preservation just from matching email display.
4. Readiness succeeds, private state loads, refresh/new tab/browser return restore the session; expired/invalid sessions refresh or require sign-in without deleting work. Session length follows Supabase/project/Google policies, not an indefinite-login promise.
5. Sign out removes auth/readiness cookies; private routes deny access again. Public local progress remains clearly separate. Never copy cloud account data into browser-local state automatically.
6. Two consenting test accounts cannot read each other's private progress/files/projects. Existing local PGlite RLS tests are useful regression evidence, not this live two-account proof.
7. Verify real cloud save/reload/two-tab CAS, file access, identity linking and existing-account magic-link delivery separately. No credentials or private backups in chat.

Overall: source implementation/local validation complete; Google provider setup, reviewed deployment and live acceptance remain blocked/open.
