# Unfinished form coverage — 2026-12-14

## Saved with private learner progress (local preview or authenticated cloud CAS)

| Form | Scope / lifecycle |
| --- | --- |
| Legacy lesson answer/reflection/checklist/evidence | Learner + original lesson; retained as revision working copy |
| Daily five-question responses | Learner + lesson or study ID; submitted immutable attempts separate; working text retained |
| Exercise/scenario/shared/weekly/revision response + evidence selection | Learner + parent FK + kind + exact target; separate sibling studies |
| Daily work plan, difficulty, timing, checklist, seven reflections | Existing persisted learningSystem plans; study-prefixed keys |
| Work review ratings/observations/reviewer | Learner + submission ID |
| Study artifact/explanation/ratings | Learner + study ID |
| Timing FPS/rows | Learner + lesson ID |
| Variant ledger, manual dialogue cues, delivery and capstone review | Learner + dedicated workbench; original saved records unchanged until explicit save |
| Worked-case analyses | Learner + case response dictionary |
| Household evidence review | Learner + target + evidence-record ID; changing evidence cannot silently reuse another record's ratings |
| Brain unfinished responses | Learner + immutable question UUID; attempts and schedule receipts remain separate |
| Personal mistake fields/lesson | Learner; explicit save creates dated mistake history |
| Optional assistant question/source lesson | Learner; never restores guardian consent or provider configuration |
| Studio record create/edit fields | Learner + module + record/version; close retains; explicit Discard resets; successful create/save clears editor draft; failed validation preserves input |
| Preparation notes/checks, bookmarks, profile learning settings | Existing progress-backed on-change persistence |

## Special handling and exclusions

- Account/learner **nickname** inputs restore in account-ID-scoped sessionStorage in the same browser tab. They are not applied or cloud-synced until Save. Successful submit clears only that field; sign-out removes nickname drafts. Storage failure is explicit.
- Login/register/recovery/reset passwords, authentication tokens, guardian consent, selected File objects, modal state, search-only filters, timer/playback controls and transient notices are not persisted as learning drafts.
- Uploaded file bytes still use explicit local IndexedDB/cloud Storage upload. After reload, select the original file again; saved evidence references remain available.
- Invalid field shapes are never passed to string/array form consumers. A persistent warning is shown, safe defaults render, and the incompatible original remains in the backup until edited/discarded. No learner evidence is silently deleted.
- Bounded JSON: 600 draft keys, depth16 per value, 250k-character strings, 5k-element arrays, 1M-character JSON. Server guards also reject forbidden prototype keys, deep trees and oversized structures. Whole cloud saves remain subject to the pre-existing 3MB limit.
- A failed save shows failure, not success; identical operation/payload retries preserve CAS idempotency. Conflict keeps this tab's text available for export and requires explicit cloud reload; never silently overwrites another session.

## Verification boundary

Automated local browser coverage includes unfinished-answer reload/isolation, malformed field recovery, advanced-study sibling draft separation and Brain source navigation, Studio close/save/discard, plus a mock transport failure/retry/conflict/export exercise. Mock browser coverage is **not** fresh authenticated production acceptance. The latter requires an authorized signed-in browser with network access to production; no API key substitutes for that session.

## Capacity/lifecycle controls

Settings → Manage unfinished form drafts shows the learner's stored draft-key count (600 maximum), exports the raw learner-scoped draft collection and allows individually confirmed removal. This also permits inspection/export/removal of incompatible historical drafts and frees space without resetting submitted attempts, reviews, plans or Studio records. Practice working copies intentionally remain available until edited or explicitly discarded. Exported JSON is private: never post it in public issues/chat.
