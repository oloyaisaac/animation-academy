# Fresh authenticated production acceptance — action required

Production: https://animation-academy-phi.vercel.app/app

## Why this remains open

Local production-build browser tests prove the real form interactions with local persistence and a clearly labeled mock cloud transport. Hosted migration 014 was separately applied and verified without changing existing learner progress. Neither is equivalent to a fresh signed-in production browser/cloud CAS check.

This workspace cannot directly establish HTTPS to the production host. GitHub's integration also returns403 for Actions-secret access, so no remote test password/session has been provisioned. No password, API key, authentication bypass, fixture account, weakened RLS or guard disablement is required or permitted to claim a pass.

## Owner-operated acceptance (no secrets in chat)

1. Sign in normally on production. Do not share your password or browser cookies.
2. Open an advanced day. Enter some **genuine unfinished learning text** without submitting an assessment. Wait for **Saved to cloud**. Reload, return to Advanced learning days and confirm the same text. No lesson completion or score should be awarded.
3. Open a second advanced day; its response fields should be independent. Switch learner profiles and verify the other learner has no copy of your private draft.
4. Open production in a second tab while both show Saved to cloud. Keep both snapshots open. In tab A edit a draft and wait for Saved to cloud. In tab B edit another field without reloading. The stale tab must show **Cloud conflict — changes not saved**, not success. Its unsaved text must remain visible.
5. In tab B use **Export current work** and verify privately that its latest text is in the JSON. **Do not post that backup here**. Reload the cloud copy only after preserving any work you need; acknowledge the confirmation. Tab A's saved copy must remain unchanged.
6. In Studio create a new planning form. Close without saving and reopen: fields resume. Use **Discard unfinished form draft**: fields reset. Save a genuine project: reopening New starts blank, while the saved project still exists. No approved production asset should be replaced.
7. If you genuinely want to attempt a study question, submit it, then open Test My Brain. Its source label/link should name that actual study rather than an unrelated unattempted topic. This creates an append-only practice attempt; do not submit fabricated evidence solely for testing.

Report only which numbered steps passed or the visible error text (redact personal information). A successful user report should be dated and recorded as owner-operated acceptance, not agent-observed automation. No API key is needed for any step.
