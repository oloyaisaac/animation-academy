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

test("MOCK OpenRouter primary and independent fallback model share only the server key and pin reviewed upstreams", async () => {
  const { assistantConfig, openRouterPreset } =
    await import("../src/lib/assistant/openrouter-setup");
  const { primary, fallback } = assistantConfig({
    AI_PRIMARY_PROVIDER: "openrouter",
    AI_PRIMARY_MODEL: openRouterPreset.primary.model,
    AI_PRIMARY_UPSTREAM: openRouterPreset.primary.upstream,
    AI_FALLBACK_PROVIDER: "openrouter",
    AI_FALLBACK_MODEL: openRouterPreset.fallback.model,
    AI_FALLBACK_UPSTREAM: openRouterPreset.fallback.upstream,
    OPENROUTER_API_KEY: "mock-server-only-key",
  });
  const requests: any[] = [];
  const result = await runAssistant(
    primary!,
    fallback,
    "Explain animation spacing",
    async (url, init) => {
      assert.equal(url, "https://openrouter.ai/api/v1/chat/completions");
      const body = JSON.parse(String(init?.body));
      requests.push(body);
      assert.equal(body.provider.allow_fallbacks, false);
      assert.equal(body.provider.zdr, true);
      assert.equal(body.provider.data_collection, "deny");
      assert.equal(body.max_tokens, 512);
      if (requests.length === 1) return new Response("", { status: 503 });
      return Response.json({
        choices: [
          { message: { content: "Compare two original spacing charts." } },
        ],
        usage: { prompt_tokens: 20, completion_tokens: 10 },
      });
    },
  );
  assert.deepEqual(
    requests.map((r) => [r.model, r.provider.only]),
    [
      [openRouterPreset.primary.model, ["openai"]],
      [openRouterPreset.fallback.model, ["deepinfra"]],
    ],
  );
  assert.equal(result.fallback, true);
  assert.equal(result.model, openRouterPreset.fallback.model);
  assert.ok(!JSON.stringify(result).includes("mock-server-only-key"));
});

test("setup rejects missing keys, identical model/upstream, and malformed upstream before any network call", async () => {
  const { validateAssistantConfig } =
    await import("../src/lib/assistant/providers");
  const { assistantConfig } =
    await import("../src/lib/assistant/openrouter-setup");
  const c: AdapterConfig = {
    provider: "openrouter",
    model: "openai/gpt-4.1-mini",
    key: "mock-key",
    upstream: "openai",
  };
  assert.throws(() => validateAssistantConfig({ ...c, key: "" }));
  assert.throws(() => validateAssistantConfig(c, { ...c }));
  assert.throws(() =>
    validateAssistantConfig({ ...c, upstream: "https://example.invalid" }),
  );
  assert.throws(() => validateAssistantConfig({ ...c, key: "key\nmalformed" }));
  assert.throws(() => assistantConfig({ AI_PRIMARY_PROVIDER: "unexpected" }));
  let calls = 0;
  await assert.rejects(
    runAssistant(c, { ...c, key: "" }, "Explain spacing", async () => {
      calls++;
      return Response.json({});
    }),
  );
  assert.equal(calls, 0);
});

test("live OpenRouter environment requires explicit upstream pinning", async () => {
  const { assistantConfig } =
    await import("../src/lib/assistant/openrouter-setup");
  assert.throws(() =>
    assistantConfig({
      AI_PRIMARY_PROVIDER: "openrouter",
      AI_PRIMARY_MODEL: "openai/gpt-4.1-mini",
      OPENROUTER_API_KEY: "mock-key",
    }),
  );
});

test("Server setup trims accidental surrounding secret whitespace, but rejects embedded newlines", async () => {
  const { assistantConfig } =
    await import("../src/lib/assistant/openrouter-setup");
  const env = {
    AI_PRIMARY_PROVIDER: "openrouter",
    AI_PRIMARY_MODEL: "openai/gpt-4.1-mini",
    AI_PRIMARY_UPSTREAM: "openai",
    OPENROUTER_API_KEY: "  test-not-a-live-key\r\n",
  };
  const { primary: parsed } = assistantConfig(env);
  assert.equal(parsed!.key, "test-not-a-live-key");
  const { validateAssistantConfig } =
    await import("../src/lib/assistant/providers");
  assert.doesNotThrow(() => validateAssistantConfig(parsed!));
  const broken = assistantConfig({
    ...env,
    OPENROUTER_API_KEY: "test\nembedded",
  });
  assert.throws(() => validateAssistantConfig(broken.primary!), ProviderError);
  assert.throws(
    () =>
      validateAssistantConfig(
        assistantConfig({ ...env, OPENROUTER_API_KEY: "  " }).primary!,
      ),
    ProviderError,
  );
});
