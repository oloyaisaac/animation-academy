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
    const { action, email, password, displayName, track } =
      await request.json();
    const db = await serverSupabase();
    const origin = new URL(request.headers.get("origin")!).origin;
    if (
      ["register", "login", "recover"].includes(action) &&
      (typeof email !== "string" || email.length > 254)
    )
      throw new Error("Enter a valid email address");
    if (
      ["register", "reset"].includes(action) &&
      (typeof password !== "string" ||
        password.length < 12 ||
        password.length > 128)
    )
      throw new Error("Use a password of 12 to 128 characters");
    let error;
    let message = "";
    if (action === "register") {
      ({ error } = await db.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${origin}/auth/callback` },
      }));
      message = "Check your email to confirm your account before signing in.";
    } else if (action === "login") {
      ({ error } = await db.auth.signInWithPassword({ email, password }));
      message = "Signed in.";
    } else if (action === "recover") {
      ({ error } = await db.auth.resetPasswordForEmail(email, {
        redirectTo: `${origin}/auth/callback?next=/reset-password`,
      }));
      message =
        "If an account exists, check its email for a password reset link.";
    } else if (action === "logout") {
      ({ error } = await db.auth.signOut());
      (await cookies()).delete(READINESS_COOKIE);
      message = "Signed out.";
    } else if (action === "reset") {
      await authenticated();
      ({ error } = await db.auth.updateUser({ password }));
      message = "Password updated.";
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
