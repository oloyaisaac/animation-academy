import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export function cloudConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}
export async function serverSupabase() {
  if (!cloudConfigured())
    throw new Error(
      "Cloud connection is not configured. Your browser data has not changed.",
    );
  const jar = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      global: {
        fetch: (input, init) =>
          fetch(input, {
            ...init,
            signal: init?.signal || AbortSignal.timeout(10000),
          }),
      },
      cookieOptions: {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
      },
      cookies: {
        getAll: () => jar.getAll(),
        setAll: (items) => {
          for (const { name, value, options } of items) {
            try {
              jar.set(name, value, options);
            } catch {
              /* Server component: route handlers perform refresh writes. */
            }
          }
        },
      },
    },
  );
}
export async function authenticated() {
  const db = await serverSupabase();
  const {
    data: { user },
    error,
  } = await db.auth.getUser();
  if (error || !user) throw new Error("UNAUTHENTICATED");
  return { db, user };
}
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return Boolean(
    origin &&
    new URL(origin).host ===
      (request.headers.get("x-forwarded-host") ||
        request.headers.get("host") ||
        new URL(request.url).host),
  );
}
export function failure(error: unknown) {
  const message =
    error instanceof Error ? error.message : "Cloud request failed";
  return Response.json(
    { error: message },
    {
      status:
        message === "UNAUTHENTICATED"
          ? 401
          : message.includes("CONFLICT")
            ? 409
            : 400,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
export function assertWrite(request: Request) {
  if (!sameOrigin(request)) throw new Error("Invalid request origin");
}
