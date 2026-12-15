/** Server adapters: imported only by the authenticated API route and mock tests. */
export type Provider = "gemini" | "openrouter";
export type AdapterConfig = {
  provider: Provider;
  model: string;
  key: string;
  upstream?: string;
};
export type AssistantResult = {
  text: string;
  inputTokens: number | null;
  outputTokens: number | null;
  provider: Provider;
  model: string;
  fallback: boolean;
};
export class ProviderError extends Error {
  usedFallback = false;
  constructor(
    public category: "transient" | "invalid" | "configuration" | "response",
  ) {
    super(`Assistant provider ${category} failure`);
  }
}
export const validModel = (s: string) => /^[a-zA-Z0-9_.:/-]{1,160}$/.test(s);
/** Reject incomplete setup before reserving quota or attempting either provider. */
export function validateAssistantConfig(
  primary: AdapterConfig,
  fallback?: AdapterConfig,
) {
  for (const c of [primary, fallback].filter((c): c is AdapterConfig => !!c)) {
    if (
      !c.key.trim() ||
      /[\r\n]/.test(c.key) ||
      !validModel(c.model) ||
      (c.upstream !== undefined &&
        (c.provider !== "openrouter" || !/^[a-z0-9-]{1,80}$/.test(c.upstream)))
    )
      throw new ProviderError("configuration");
  }
  if (
    fallback &&
    primary.provider === fallback.provider &&
    primary.model === fallback.model &&
    primary.upstream === fallback.upstream
  )
    throw new ProviderError("configuration");
}
async function responseJSON(response: Response) {
  if (!response.ok)
    throw new ProviderError(
      response.status === 408 ||
        response.status === 429 ||
        response.status >= 500
        ? "transient"
        : "invalid",
    );
  const raw = await response.text();
  if (raw.length > 100000) throw new ProviderError("response");
  try {
    return JSON.parse(raw);
  } catch {
    throw new ProviderError("response");
  }
}
const tokenCount = (v: unknown) =>
  Number.isSafeInteger(v) && Number(v) >= 0 ? Number(v) : null;
export async function geminiAdapter(
  c: AdapterConfig,
  prompt: string,
  transport: typeof fetch = fetch,
): Promise<Omit<AssistantResult, "fallback">> {
  const r = await transport(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(c.model)}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": c.key },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 512, temperature: 0.4 },
      }),
    },
  );
  const d = await responseJSON(r);
  const text = d.candidates?.[0]?.content?.parts
    ?.map((p: { text?: string }) => p.text ?? "")
    .join("");
  if (typeof text !== "string" || !text.trim() || text.length > 16000)
    throw new ProviderError("response");
  return {
    text,
    provider: "gemini",
    model: c.model,
    inputTokens: tokenCount(d.usageMetadata?.promptTokenCount),
    outputTokens: tokenCount(d.usageMetadata?.candidatesTokenCount),
  };
}
export async function openRouterAdapter(
  c: AdapterConfig,
  prompt: string,
  transport: typeof fetch = fetch,
): Promise<Omit<AssistantResult, "fallback">> {
  const r = await transport("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${c.key}`,
    },
    signal: AbortSignal.timeout(8000),
    body: JSON.stringify({
      model: c.model,
      messages: [{ role: "user", content: prompt }],
      max_tokens: 512,
      temperature: 0.4,
      provider: {
        allow_fallbacks: false,
        data_collection: "deny",
        zdr: true,
        ...(c.upstream ? { only: [c.upstream] } : {}),
      },
    }),
  });
  const d = await responseJSON(r);
  const text = d.choices?.[0]?.message?.content;
  if (typeof text !== "string" || !text.trim() || text.length > 16000)
    throw new ProviderError("response");
  return {
    text,
    provider: "openrouter",
    model: c.model,
    inputTokens: tokenCount(d.usage?.prompt_tokens),
    outputTokens: tokenCount(d.usage?.completion_tokens),
  };
}
export async function runAssistant(
  primary: AdapterConfig,
  fallback: AdapterConfig | undefined,
  prompt: string,
  transport: typeof fetch = fetch,
): Promise<AssistantResult> {
  validateAssistantConfig(primary, fallback);
  if (!prompt.trim() || prompt.length > 12000)
    throw new ProviderError("invalid");
  async function call(c: AdapterConfig) {
    try {
      return await (c.provider === "gemini"
        ? geminiAdapter(c, prompt, transport)
        : openRouterAdapter(c, prompt, transport));
    } catch (e) {
      if (e instanceof ProviderError) throw e;
      if (
        e instanceof Error &&
        ["AbortError", "TimeoutError", "TypeError"].includes(e.name)
      )
        throw new ProviderError("transient");
      throw new ProviderError("response");
    }
  }
  try {
    return { ...(await call(primary)), fallback: false };
  } catch (e) {
    if (
      !(e instanceof ProviderError) ||
      e.category !== "transient" ||
      !fallback
    )
      throw e;
    try {
      return { ...(await call(fallback)), fallback: true };
    } catch (error) {
      if (error instanceof ProviderError) error.usedFallback = true;
      throw error;
    }
  }
}
