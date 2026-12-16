import { cookies } from "next/headers";
import { READINESS_COOKIE } from "@/lib/cloud/readiness-receipt";
import {
  assertWrite,
  authenticated,
  failure,
  serverSupabase,
} from "@/lib/cloud/server";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const { user } = await authenticated();
    return Response.json(
      { user: { id: user.id, email: user.email } },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (e) {
    return failure(e);
  }
}
export async function POST(request: Request) {
  try {
    assertWrite(request);
    const { action, email, displayName, track } = await request.json();
    const db = await serverSupabase();
    const origin = new URL(request.headers.get("origin")!).origin;
    let error;
    let message = "";
    if (action === "google" || action === "linkGoogle") {
      // Public provider capability metadata only; never fetch dashboard secrets.
      let googleEnabled = false;
      try {
        const settings = await fetch(
          `${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/settings`,
          {
            headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY! },
            cache: "no-store",
            signal: AbortSignal.timeout(5000),
          },
        );
        googleEnabled =
          settings.ok && (await settings.json()).external?.google === true;
      } catch {
        /* Fail closed with a recoverable message, not a broken broker page. */
      }
      if (!googleEnabled)
        throw new Error(
          "Google sign-in is not available yet. Continue learning without signing in, or use an existing-account email link. The owner must enable Google in Supabase.",
        );
      const options = {
        redirectTo: `${origin}/auth/callback`,
        skipBrowserRedirect: true,
        queryParams: { prompt: "select_account" },
      };
      if (action === "linkGoogle") await authenticated();
      const result =
        action === "linkGoogle"
          ? await db.auth.linkIdentity({ provider: "google", options })
          : await db.auth.signInWithOAuth({ provider: "google", options });
      if (result.error || !result.data.url)
        throw new Error(
          "Google sign-in is unavailable. Please retry or contact the owner to check Google provider configuration.",
        );
      return Response.json(
        { url: result.data.url },
        { headers: { "Cache-Control": "no-store" } },
      );
    } else if (action === "magiclink") {
      if (
        typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        email.length > 254
      )
        throw new Error("Enter a valid email address");
      const result = await db.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: false,
          emailRedirectTo: `${origin}/auth/callback`,
        },
      });
      // Same response for unknown accounts and delivery errors: never enumerate owners.
      void result;
      message =
        "If this existing account can receive sign-in links, check its email. Open the link in this browser. You do not need a new password.";
    } else if (action === "logout") {
      ({ error } = await db.auth.signOut());
      (await cookies()).delete(READINESS_COOKIE);
      message = "Signed out.";
    } else if (action === "learner") {
      const { db, user } = await authenticated();
      if (
        !["adult", "young"].includes(track) ||
        typeof displayName !== "string" ||
        !displayName.trim() ||
        displayName.length > 100
      )
        throw new Error("Use a learner nickname of 1–100 characters");
      const { error: init } = await db.rpc("bootstrap_academy");
      if (init) throw new Error(init.message);
      ({ error } = await db
        .from("learners")
        .update({ display_name: displayName.trim() })
        .eq("guardian_id", user.id)
        .eq("track", track));
      message = "Learner nickname saved.";
    } else if (action === "profile") {
      const { db, user } = await authenticated();
      const { error: init } = await db.rpc("bootstrap_academy");
      if (init) throw new Error(init.message);
      if (
        typeof displayName !== "string" ||
        !displayName.trim() ||
        displayName.length > 100
      )
        throw new Error("Use a nickname of 1–100 characters");
      ({ error } = await db
        .from("profiles")
        .update({ display_name: displayName.trim() })
        .eq("id", user.id));
      message = "Account nickname saved.";
    } else throw new Error("Unknown account action");
    if (error) throw new Error(error.message);
    return Response.json(
      { message },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (e) {
    return failure(e);
  }
}
