# Test report — 2026-12-14

## Passed
- `npm run typecheck`: TypeScript, no errors.
- `npm test`: **9/9 unit/content tests**. Twelve stages and multiple substantive lessons; daily schedule =120 minutes; lesson sequence; completion gate; version preservation; approved asset immutability; episode checklist gate; HTTPS publication URL validation; Studio modules and actual video metadata.
- `npm run build`: Next.js optimized production build succeeded.
- `npm run test:e2e`: **7/7 browser tests**, Chromium against the local production server. See `tests/e2e/academy.spec.ts`.
  1. Dashboard/roadmap/daily navigation and incomplete assessment rejection; no page errors in that flow.
  2. Complete a lesson, reload progress, switch to young track with separate zero progress.
  3. Create project and episode script, edit revision, complete 11 quality checks, approve, reload, create unlocked next revision.
  4. Upload PNG, render image, download original filename, reload and retrieve IndexedDB asset.
  5. 390px mobile navigation, editor, Escape close, no horizontal page overflow in checked views.
  6. Create series, character, reference metadata, panel, prompt, scene, audio metadata, final-version metadata and task; retrieve/search prompt; reject a publishing record without an approved episode.
  7. Submit a learning project and promote it as an experimental Studio asset with source-assignment provenance.

Desktop dashboard screenshot was inspected visually at 1440px. The screenshot is an ignored intermediate check, not a deliverable or product asset.

## Live database structural verification
Supabase foundation migration succeeded. Query returned six public tables, RLS true on each, nine public policies, no anonymous policies, bucket private with 40 MB limit. Public signup was disabled and confirmed by the auth configuration response. These checks **are not cross-user authorization tests**.

## Not tested / not complete
Registration/login/invitation flows; live frontend-to-database persistence; cross-user personal/shared file isolation; email delivery; actual cloud upload/download; collaborative concurrency; real review feedback; storage revocation; full WCAG audit; all-device/resolution coverage; Safari and iOS; all curriculum links; full video playback/embedding on a real learner network; every Studio asset type’s actual binary upload; final episode publishing-record positive path; production browser behaviour behind Vercel authentication.

Image binary round-trip is tested. Audio/video preview controls are implemented but should not be reported as proven playback of uploaded real clips until media fixtures are exercised.

## Issues encountered and resolved
- Initial TypeScript failure: Lucide `Map` shadowed native `Map`; renamed icon import.
- Browser CDN blocked by network restrictions: installed npm-bundled Chromium and extracted its provided libraries instead.
- Dev server blocked local HMR origin and left interactions unhydrated in local tests: added explicit local origins; final preview and tests use a production server. No production hydration issue observed.
- Browser assertions made too-broad selections or assumed view state survived reload: narrowed semantic locators and explicitly navigated after reload. Final suite passed.

## Verification limits
A passing local suite does not prove cloud security or final delivery. Final hosting status and any verification restrictions are documented in AGENT_STATE.md and the completion report.
