import { NextResponse } from "next/server";
import { serverSupabase } from "@/lib/cloud/server";
export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  if (code) {
    const db = await serverSupabase();
    const { error } = await db.auth.exchangeCodeForSession(code);
    if (!error)
      return NextResponse.redirect(
        new URL(
          url.searchParams.get("next") === "/reset-password"
            ? "/reset-password"
            : "/app",
          url.origin,
        ),
      );
  }
  return NextResponse.redirect(
    new URL(
      "/login?error=The+email+link+is+invalid+or+expired.+Please+request+a+new+one.",
      url.origin,
    ),
  );
}
