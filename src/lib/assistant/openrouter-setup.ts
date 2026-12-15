import { ProviderError, type AdapterConfig } from "./providers";

/** Explicit opt-in preset. Secrets still come only from server environment variables. */
export const openRouterPreset = {
  primary: { model: "openai/gpt-4.1-mini", upstream: "openai" },
  fallback: {
    model: "mistralai/mistral-small-3.2-24b-instruct",
    upstream: "deepinfra",
  },
} as const;

export function assistantConfig(env: Record<string, string | undefined>) {
  const read = (prefix: string): AdapterConfig | undefined => {
    const provider = env[`${prefix}_PROVIDER`];
    if (!provider) return undefined;
    if (provider !== "gemini" && provider !== "openrouter")
      throw new ProviderError("configuration");
    if (provider === "openrouter" && !env[`${prefix}_UPSTREAM`])
      throw new ProviderError("configuration");
    return {
      provider,
      model: env[`${prefix}_MODEL`] ?? "",
      key: (
        env[provider === "gemini" ? "GEMINI_API_KEY" : "OPENROUTER_API_KEY"] ??
        ""
      ).trim(),
      ...(env[`${prefix}_UPSTREAM`]
        ? { upstream: env[`${prefix}_UPSTREAM`] }
        : {}),
    };
  };
  const primary = read("AI_PRIMARY"),
    fallback = read("AI_FALLBACK");
  return { primary, fallback };
}
