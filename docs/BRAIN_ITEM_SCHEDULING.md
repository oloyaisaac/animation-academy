# Persisted item-level Brain scheduling

Task BRAIN-02, 2026-12-14. This completes the requested **item-level scheduling by age/support band, difficulty and retry history**. It does not claim a clinically/empirically calibrated age assessment, automatic correctness grading, or completion of unrelated daily-system work.

## Item identity and persistence
A stable item key combines lesson ID, response type and an FNV32 fingerprint of the exact source prompt/model. Vocabulary terms are distinct items; one lesson's success cannot clear a different term/type's weakness. Support band and difficulty are deliberately not part of identity, so changing support does not discard an item's retry history. A changed source produces a new item identity rather than inheriting an obsolete score. The hash identifies curriculum content; it is not a security/identity hash.

Existing `BrainState.version=1` remains compatible. Optional fields:
- `preferences`: guardian-selected `ageBand` (`child`, `teen`, `adult`) and new-item starting `difficulty` (integer1–5).
- Each new question snapshots `itemKey`, `ageBand`, `difficulty`, `selectionReason`.
- Append-only `repetitions`: unique ID, session/question/item references, self-recall rating, actual rating timestamp, support/difficulty used, attempt/failure counters, success streak, next difficulty, interval minutes and exact due timestamp.

The latest repetition per key is the saved schedule. No redundant mutable schedule cache can drift from the history. Browser persistence, backup/import and existing private cloud-CAS profile saves carry the same structure. Responses, scored sessions and receipts are immutable; a retry is a new session/question. Preferences can change without rewriting old questions or dates. Unrated answers do not schedule anything.

Old sessions/answers/ratings are left byte-for-byte unchanged. They have no reliable actual rating timestamps, so no fictional due receipts are backfilled. Their exact-source failures can still seed Weak Areas until a new scheduled result supersedes them. Older unrated legacy questions can still be answered/rated without inventing scheduling metadata. First use of a new scheduled item starts its dated history.

## Support and difficulty
No birth date or exact age is collected. Guardian support bands default to younger/level1 for the young profile and adult/level3 for the adult profile; preferences remain independent per learner. These choices are learning support, not identity or provider eligibility controls.

Younger prompts explicitly permit drawings, spoken answers and guardian-scribed words; teen prompts encourage manageable original reasoning; adult prompts ask for inspectable production decisions. Five levels add supported observation, guided example, independent checking, constrained comparison, then transfer to an unfamiliar original subject. Existing items use their last adaptive next-level; the preference selects the starting level of unseen items only.

## Rule version1
| Result | Next interval | Difficulty |
|---|---|---|
| Needs revision (0) | Younger10min / teen20min / adult30min | Used level minus1, minimum1; success streak resets |
| Due successful recall (1) | Success streak1…5+:1/3/7/14/30days, multiplied by younger0.5 / teen0.75 / adult1 | Increase one level after each pair of qualifying due successes; maximum5 |
| Early success, or repeated same item in one session | Keep its existing due date, interval and successful streak | No increase |

Each rating remains in attempt history. Failures count even on early practice; practice cannot suppress an observed failure. A small vocabulary bank may repeat an item to supply10prompts, but those same-session successful duplicates never inflate spacing/difficulty. Times are UTCinstants; UI displays them in the browser's local timezone. Invalid/backwards rating order is rejected. This is an explicit heuristic, not a provider-backed learning efficacy claim. Future algorithm revisions must retain this rule for existing receipts, not reinterpret history.

## Selection and UI
Within mode eligibility: due failed items → due successful reviews → unseen items → explicitly labelled early practice. Due items use earliest due time; new items rotate across sessions, with response-type diversity within the priority tier. No untaught lesson enters the bank. Vocabulary/Practical modes retain their response-type filters. Weak Areas uses item-specific latest failures, exact-source legacy failures and actual recorded work/mistakes; a new successful result clears that item's historical Brain failure. Daily/Weekly modes admit due old taught items as well as recent learning.

The page shows support/starting-level controls, each question's support/level/selection reason, and a saved due queue with attempts, failures, success streak, next difficulty and exact dates. Queue display shows the first30saved items, but all participate in scheduling. No due item is required to exist before starting: future-only items are labelled early practice instead of falsely described as due. The refresh button updates the visible due count; session selection always consults the current clock. Saved source-revision receipts remain historical; only items in the current eligible source bank are selected.

## Validation and database
Shared validation rejects malformed preferences/item metadata, duplicate question/receipt IDs, missing receipts, tampered counts/intervals/dates, backwards clocks and history edits. Replay checks all receipt calculations and references; JSONB key ordering does not affect validation. Migration013 adds an invoker trigger on existing private learner progress. It independently verifies receipt provenance, append-only ordering, support/difficulty bounds and the same interval/due/counter calculation. Existing owner RLS/CAS remains unchanged; no tables/keys/provider activation are introduced.

Hosted migration `persisted_brain_item_scheduling` ledger version`20261215133047` applied; trigger enabled. Before/after aggregate existing-progress fingerprint`59be2ae9322d755758d8c67614c08632` unchanged. Fresh rollback-only synthetic owner/outsider tests verified persisted12houryounger success spacing, forged-date denial, receipt deletion denial, invalid difficulty denial and owner isolation. All fixture records were rolled back and absence verified. Service ledger timestamp is Dec15; task date is Dec14. This is hosted SQL behavior, not a new authenticated browser session.

## Tests
-114/114unit/integration PASS, including deterministic all-band spacing, term/source identity, difficulty growth/lapse/bounds, interval cap, early/same-session inflation prevention, due priority, weakness recovery, old taught due items, JSONB/export roundtrip, legacy preservation, malformed/tampered history and real embeddedPostgres trigger tests.
-Typecheck and productionbuild PASS.
-FULL51/51browserPASS(5.5min), including mobile actual lesson attempt→teenlevel4→failed item→reload saved due→early practice→clock-advanced due retry atlevel3→successful18hourinterval→unchanged prior score→young profile default/isolation, plus all prior Academy/Studio/auth/approval/content/theme regressions.
-Original unit test directly assigned a scheduled question's rating and failed the new receipt requirement. Updated it to use the same atomic rating+receipt helper as the UI; kept its old immutability and Weak Areas assertions.

## Production closure
Runtime`7a2536795a898f572646ce77470c607a0f0dfe94` deployedREADY/PROMOTEDas`dpl_E5UnXw6kjTf4sW6HunTPRs3XP8F6`athttps://animation-academy-phi.vercel.app; exactGitSHA/productionaliasesverified. RealpostdeployHTTPSassistant-disabled200/foreign-origin400/anonymous-cloud401PASS. Local browser acceptance and hostedSQLbehavior are distinct from a newly authenticated production browser session; no such new browser session is claimed. PR9:https://github.com/oloyaisaac/animation-academy/pull/9follows externally mergedPR8. Existing provider-disabled/Gemini restrictions remain unchanged. BRAIN-02closed; broader daily-system acceptance remains separately tracked.
