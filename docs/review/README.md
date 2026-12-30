# Independent acceptance handoff

Status: **PENDING external human review**, not accepted. No reviewer or evidence is invented. Publication is a technical release, not a claim of pedagogical approval.

Scope is runtime `e76e9542335ce08fe075eda0b5ae9cff19a976db`, 80 study packs, 27 source-video URLs/160 placements and 16 five-study projects. Review at https://animation-academy-phi.vercel.app. Public browsing is device-only; use your existing account for authorised cloud review. Do not create replacement accounts, share credentials or submit real learner work as test fixtures.

## Full audiovisual and regional playback review

Use `video-full-watch-ledger.csv`. A human must watch AND listen to every listed source from beginning to end (including material outside the recommended chapters), using ordinary authorised streaming. Do not bypass region/age restrictions or download without permission. Record actual country, network, device/browser, review date, interruptions, playback failure and timestamps. Check visual legibility, audibility, caption accuracy, software version mismatch, sponsor/paid prerequisites, unsafe/stereotyped examples, age/account eligibility and consistency with every assigned study's watch task. A successful page load, thumbnail, transcript, embedded player or short playback is not a full-watch pass. Reused sources require checking all listed task placements. For Uganda playback acceptance, a reviewer must actually test from Uganda; do not infer it from a server location.

If unavailable or unsuitable: mark BLOCKED and give the exact issue. Preserve the offline route while a relevant replacement is researched and verified; never pad with an unrelated video. Record link-only and embedded behaviour separately where they differ. Do not expose personal network identifiers or learner data in evidence.

## Independent human editorial acceptance

Use `study-editorial-ledger.csv`. Reviewer must be a real person other than the authoring agent. State relevant teaching/animation experience and any involvement or conflict; a second automated agent does not qualify. Review all 80 days in learning order, not only a sample. Try the numbered demonstration and five exercises with the stated materials, without guessing missing steps. Check simple-English definitions, factual correctness, practical timing, poor/improved examples, five vocabulary terms, all five questions and model/criterion fit. Check scenarios demand a real constrained decision and do not reveal a solution before an attempt. Check younger tasks can be done safely without prohibited accounts and preserve each participant's contribution.

Review all 80 revision situations against realistic saved weak-rubric fixtures and all 16 projects against their five contributing studies. Confirm a project does not require concepts not yet reached or mistake a mock/prediction for an executed production. Verify feedback, evidence versioning, preservation of previous work and the difference between completion, practice, competency and mastery.

Decision per row: ACCEPT / CHANGES REQUIRED / BLOCKED. Every non-acceptance needs an actionable finding, location, severity and retest criterion. Final signed statement names the exact runtime/catalog, all reviewed rows, dates, unresolved issues and an explicit accept/reject decision. No overall acceptance while blocking rows remain. Return findings before recording approval; corrections must be rechecked against the new revision.

## Further-reading link re-check

Use `further-reading-ledger.csv` (32 rows, added 2026-12-30). Each row names a public page attached to lessons in `content/lesson-references.json`. The recorded dates are retrieval checks made by an agent tool, not human review. A reviewer should reopen each URL in a normal browser and confirm: the page still loads, its contents still match the published note, its stated scope/caveats are still accurate, and any age/account/region or reuse dependency is still described honestly. Record the reviewer, date and decision (ACCEPT / CHANGES REQUIRED / BLOCKED) with a concrete correction. Do not accept a row because a link preview loaded or a search result described the site.

## Signed-in cloud/cross-device acceptance (owner-run)

Use `AUTH_ACCEPTANCE.md`. It is marked **NOT RUN**: no human has signed in, saved, reloaded or crossed devices on a connected project from this repository's automation. The two failing `tests/e2e/auth.spec.ts` cases are missing-Supabase environment failures and prove nothing about a real session. Do not record PASS from a SQL session, a deployment log or an agent's summary; only the owner's own browser rows count, with the exact result and sanitised evidence.

## Machine link-health is not review

`content/video-health.json` (27 ids, oEmbed, 2026-12-30) and `docs/review/further-reading-ledger.csv` are machine checks: they establish that a URL resolves and (for oEmbed) which title and author it returns. They never establish playback, captions, region, age eligibility, price or suitability. Those remain rows in `video-full-watch-ledger.csv` and `further-reading-ledger.csv`, and stay `PENDING`.

## What is already proven, and what is not

Local structural/server-render/integration tests and hosted SQL preservation checks are documented in ../DAILY_LESSON_EXPANSION.md. They do not fill these human-review columns. A SQL authenticated-role retrieval proves database access under that role, not a fresh browser login. Keep signed-in production session acceptance separate.
