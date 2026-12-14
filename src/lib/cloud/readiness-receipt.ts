import { createHmac, timingSafeEqual } from "node:crypto";
export const READINESS_COOKIE = "academy-cloud-ready";
export const READINESS_VERSION = "v1";
export const READINESS_TTL = 30 * 60;
// This is a connection-health receipt, NOT an authorization credential.
// Domain-separated HMAC binds it to the already verified HttpOnly Supabase session.
function signature(userId: string, sessionKey: string, expires: number) {
  return createHmac("sha256", sessionKey)
    .update(
      `academy:connection-readiness:${READINESS_VERSION}:${userId}:${expires}`,
    )
    .digest("hex");
}
export function issueReadiness(
  userId: string,
  sessionKey: string,
  now = Date.now(),
) {
  if (!userId || !sessionKey) throw new Error("Authenticated session required");
  const expires = Math.floor(now / 1000) + READINESS_TTL;
  return `${READINESS_VERSION}.${expires}.${signature(userId, sessionKey, expires)}`;
}
export function validReadiness(
  value: string | undefined,
  userId: string,
  sessionKey: string,
  now = Date.now(),
): boolean {
  if (!value || !userId || !sessionKey) return false;
  const parts = value.split(".");
  if (
    parts.length !== 3 ||
    parts[0] !== READINESS_VERSION ||
    !/^\d{10}$/.test(parts[1]) ||
    !/^[a-f0-9]{64}$/.test(parts[2])
  )
    return false;
  const expires = Number(parts[1]);
  const current = Math.floor(now / 1000);
  if (expires <= current || expires > current + READINESS_TTL) return false;
  return timingSafeEqual(
    Buffer.from(parts[2], "hex"),
    Buffer.from(signature(userId, sessionKey, expires), "hex"),
  );
}
