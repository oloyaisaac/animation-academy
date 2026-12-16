import { NextResponse } from "next/server";
import { serverSupabase } from "@/lib/cloud/server";
export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  try {
    if (code && !url.searchParams.has("error")) {
      const db = await serverSupabase();
      const { error } = await db.auth.exchangeCodeForSession(code);
      if (!error) return NextResponse.redirect(new URL("/app", url.origin));
    }
  } catch {
    /* Do not expose provider errors, codes or tokens. */
  }
  return NextResponse.redirect(
    new URL("/login?error=signin_failed", url.origin),
  );
}
