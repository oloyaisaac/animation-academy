import { test } from "node:test";
import assert from "node:assert/strict";
import {
  runAssistant,
  ProviderError,
  type AdapterConfig,
} from "../src/lib/assistant/providers";
const primary: AdapterConfig = {
  provider: "gemini",
  model: "test-model",
  key: "test-not-a-live-key",
};
const fallback: AdapterConfig = {
  provider: "openrouter",
  model: "example/test-model",
  key: "test-not-a-live-key",
};
test("MOCK adapters parse Gemini tokens, keep keys out of URL and use bounded request signal", async () => {
  const mock: typeof fetch = async (url, init) => {
    assert.ok(!String(url).includes(primary.key));
    assert.ok(init?.signal);
    assert.equal(
      (init?.headers as Record<string, string>)["x-goog-api-key"],
      primary.key,
    );
    return Response.json({
      candidates: [{ content: { parts: [{ text: "Observe the spacing." }] } }],
      usageMetadata: { promptTokenCount: 12, candidatesTokenCount: 5 },
    });
  };
  const r = await runAssistant(primary, undefined, "Explain spacing", mock);
  assert.equal(r.inputTokens, 12);
  assert.equal(r.fallback, false);
});
test("MOCK transient429 fails over once to separate OpenRouter adapter, not invalid input/auth/budget failures", async () => {
  let calls = 0;
  const mock: typeof fetch = async (url, init) => {
    calls++;
    if (calls === 1) return new Response("rate limited", { status: 429 });
    assert.equal(url, "https://openrouter.ai/api/v1/chat/completions");
    const body = JSON.parse(String(init?.body));
    assert.equal(body.provider.allow_fallbacks, false);
    return Response.json({
      choices: [{ message: { content: "Try a small offline example." } }],
      usage: { prompt_tokens: 10, completion_tokens: 8 },
    });
  };
  assert.equal(
    (await runAssistant(primary, fallback, "Explain spacing", mock)).fallback,
    true,
  );
  assert.equal(calls, 2);
  for (const status of [400, 401, 402, 403, 404, 422]) {
    calls = 0;
    await assert.rejects(
      runAssistant(primary, fallback, "Explain spacing", async () => {
        calls++;
        return new Response("secret provider message", { status });
      }),
      (e: unknown) =>
        e instanceof ProviderError &&
        e.category === "invalid" &&
        !e.message.includes("secret"),
    );
    assert.equal(calls, 1);
  }
});
test("MOCK timeouts retry only fallback, malformed successful responses never retry, and invalid config makes no network call", async () => {
  let calls = 0;
  await assert.rejects(
    runAssistant(primary, fallback, "Explain spacing", async () => {
      calls++;
      throw new DOMException("timeout", "TimeoutError");
    }),
  );
  assert.equal(calls, 2);
  calls = 0;
  await assert.rejects(
    runAssistant(primary, fallback, "Explain spacing", async () => {
      calls++;
      return Response.json({});
    }),
  );
  assert.equal(calls, 1);
  calls = 0;
  await assert.rejects(
    runAssistant(
      { ...primary, model: "../bad?key=bad" },
      fallback,
      "Explain",
      async () => {
        calls++;
        return Response.json({});
      },
    ),
  );
  assert.equal(calls, 0);
});
