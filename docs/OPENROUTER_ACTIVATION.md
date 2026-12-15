## Assistant early-failure diagnostic patch — 2026-12-14

Owner supplied screenshot showing generic outer-route unavailable message. Hosted sanitized assistant_requests query returned zero rows, so no quota reservation/provider-stage receipt exists; root cause NOT confirmed, not proof of empty credits or upstream outage. Vercel metadata confirms plain routing settings unchanged and Sensitive Production secret still present; secret value never retrieved. Normalize surrounding secret whitespace server-side (embedded newline remains rejected), and return an explicit sanitized configuration error for pre-reservation ProviderError instead of generic outer failure. No privacy/auth/quota relaxation, database mutation or live provider test. 126unit/integration + typecheck + build PASS; live retry still required after deployment. Earlier125-test checkpoint superseded. No browser regression rerun for this server-only patch.

## Owner-only OpenRouter activation — 2026-12-14

Owner confirmed key added. Vercel metadata confirms OPENROUTER_API_KEY Sensitive/Secret, Production-only, decrypted=false; value not retrieved. Existing sole account-owner profile identified through hosted metadata (not an age-verification claim); production UUID allowlist configured without publishing its value. Explicit primary GPT-4.1-mini/OpenAI and fallback Mistral Small 3.2/DeepInfra configured, AI_ENABLED=true. Inserted one owner settings row: enabled, 10 requests/day, 100/month, 16000 reserved tokens/request, 80000/day, 800000/month. Preflight usage count 0 and learner fingerprint395df3ca17e3391a69fc6d1212e2a458 unchanged. No learner rows modified, migration reapplied, credits purchased or privacy filters relaxed. Provider-side spend cap/auto-recharge remain unverified.

Exact runtime162f2239516cb5828043994024de37270b7f5c07 deployment dpl_nFLenUGteCn99Zz6XKghmHuo3DL9 verified READY/PROMOTED for Production with alias https://animation-academy-phi.vercel.app; runtime environment-name metadata includes the server secret and all configured AI settings. Existing125unit/integration/typecheck/build and2affectedbrowserPASS apply to this unchanged runtime. Live provider requests, actual billing, account/region/ZDR-route eligibility and real fallback remain UNTESTED: no authorized owner browser session is available to this agent. Do not bypass authentication or retrieve the server secret to manufacture a live test. Next: signed-in adult owner uses Optional learning assistant with a generic no-PII question; inspect sanitized model/fallback receipt and accounting. Fresh cloud save/reload/conflict acceptance remains separately open. This checkpoint supersedes historical key-pending/AI-off notes below.

## Bounded owner-operated live check

1. Sign in normally at https://animation-academy-phi.vercel.app and select the adult profile.
2. Open Optional learning assistant. Select a lesson; ask: "Explain timing and spacing with one tiny bouncing-ball exercise."
3. Confirm the adult/no-personal-data checkbox and press **Ask optional assistant** once. This can consume existing provider credits; no purchase is needed or authorized by this checklist.
4. Share only the non-sensitive result: success/error, reported model, fallback yes/no and token counts. Never send keys, cookies, private learner data or account screenshots containing secrets.
5. An insufficient-credit, privacy-route or account error is a valid blocker. Do not purchase credits or weaken privacy to complete acceptance. A primary success does not prove fallback. Fallback remains covered by mocked transient-failure tests until a separately authorized real observation; do not break production deliberately to force it.

# OpenRouter primary + fallback activation

Prepared 2026-12-14. User approved an adult-operated OpenRouter primary plus a second OpenRouter model as fallback. Gemini remains blocked in this family client. No key was requested in chat, retrieved, committed or provisioned by the agent. No live request, credit purchase, auto-recharge or paid-service activation has been performed.

## Selected candidate configuration

| Role | OpenRouter model | Allowed upstream |
|---|---|---|
| Primary | `openai/gpt-4.1-mini` | `openai` |
| Fallback | `mistralai/mistral-small-3.2-24b-instruct` | `deepinfra` |

Public endpoint metadata retrieved on the preparation date confirms these model/upstream combinations are listed. Availability for this account, country, balance and requested privacy filters still needs a real authorized request. Both use OpenRouter, so a broker-wide outage, empty credits or invalid shared key is NOT repaired by the fallback. Different upstreams can help with model/upstream-specific temporary failures.

Every OpenRouter payload now requests `data_collection: deny`, `zdr: true`, `allow_fallbacks: false` and, when configured, an explicit `only` upstream allowlist. No silent third upstream routing. A privacy-filter failure must NOT be 'fixed' by removing these protections. ZDR here is a requested routing constraint, not independently audited proof of zero retention throughout the entire chain. Operational/billing/security metadata may still be retained.

## Secure owner action required NOW

In Vercel → animation-academy → Settings → Environment Variables:

1. Add `OPENROUTER_API_KEY` with your existing key, **Sensitive**, **Production** only. Do not use a `NEXT_PUBLIC_` name, paste it in chat, or put it in a repository file. Do not add `GEMINI_API_KEY` for this setup.
2. In OpenRouter configure a key-level spend cap you accept (a conservative initial suggestion is US$1, not a promise of final billing), and keep auto-recharge off. This does not authorize buying credits. If your existing balance is insufficient, report it rather than purchasing automatically.
3. Tell the agent only **key added**. Do not change `AI_ENABLED` yet. Environment changes require a subsequent deployment.

The agent can then set non-secret model/upstream configuration, confirm the authenticated owner's UUID allowlist from trusted account metadata, and configure the existing assistant_settings row with conservative caps. Suggested initial limits:10 logical requests/day,100/month,16000 reserved tokens/request,80000/day,800000/month (existing schema defaults). These are usage controls, not a dollar billing guarantee. Activation should remain owner-specific; the younger profile has no AI request UI. The guardian confirmation is not proof of identity or age.

Non-secret values to apply after secure key setup:

```
AI_PRIMARY_PROVIDER=openrouter
AI_PRIMARY_MODEL=openai/gpt-4.1-mini
AI_PRIMARY_UPSTREAM=openai
AI_FALLBACK_PROVIDER=openrouter
AI_FALLBACK_MODEL=mistralai/mistral-small-3.2-24b-instruct
AI_FALLBACK_UPSTREAM=deepinfra
```

`AI_OWNER_IDS` must be the verified authenticated adult owner's UUID, never a guessed ID. Enable the specific database settings row and `AI_ENABLED=true` only after these prerequisites; redeploy and conduct one bounded real adult-operated request. Never retrieve the key value to verify setup—check metadata/presence and the sanitized request outcome instead.

## Costs and terms reviewed (not legal clearance or live acceptance)

- OpenRouter terms https://openrouter.ai/terms:18+ operator; paid credits/fees may apply; no free-use assumption; model availability may change.
- Primary endpoint metadata https://openrouter.ai/api/v1/models/openai/gpt-4.1-mini/endpoints: OpenAI upstream lists $0.40 input/$1.60 output per million tokens at retrieval, excluding other fees.
- Fallback endpoint metadata https://openrouter.ai/api/v1/models/mistralai/mistral-small-3.2-24b-instruct/endpoints: DeepInfra tiers list input $0.06–$0.1125/output $0.16–$0.30 per million tokens at retrieval. Tier/pricing/privacy-filter eligibility is not guaranteed. No blanket dollar estimate is inferred from token reservations.
- Routing controls https://openrouter.ai/docs/guides/routing/provider-selection: `only`, `allow_fallbacks`, `data_collection`, `zdr` documented. A listed endpoint need not satisfy all requested constraints.
- OpenAI Services Agreement https://openai.com/policies/services-agreement/ (effective January1,2026), sections3.3/4.2: parental consent for minors, content responsibilities, no training absent explicit agreement. Under18 guidance https://developers.openai.com/api/docs/guides/safety-checks/under-18-api-guidance requires additional safeguards; do not send children's personal data. This configuration is for the adult operator's general authored-lesson questions, not independent child chat.
- Supported-country page https://help.openai.com/en/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories includes Uganda; this alone does not prove OpenRouter account/upstream availability.
- DeepInfra https://deepinfra.com/terms (October15,2026), sections5/7(b), and https://deepinfra.com/privacy (August15,2026): lawful data rights/consents required, inference-data non-training/non-retention commitments with stated support/legal/abuse/metadata exceptions. OpenRouter intermediary terms and account settings still apply. No sensitive data should be sent.

## Test and activation boundaries

Mock tests cover OpenRouter→OpenRouter temporary-error fallback, exact model/upstream selection, ZDR/no-training routing flags,512-token cap, no key leakage in results, missing/malformed keys and invalid/duplicate configurations rejected before network calls. Existing tests cover no fallback on400/401/402/403/404/422 and conservative quota/isolation behavior. Neither mock calls nor public model metadata prove live billing, provider response quality, ZDR eligibility or authenticated production operation. Keep offline learning available on all failures.
