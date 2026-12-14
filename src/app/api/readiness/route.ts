import { cookies } from "next/headers";
import { authenticated, assertWrite, failure } from "@/lib/cloud/server";
import { verifyCloudReadiness, ReadinessError } from "@/lib/cloud/readiness";
import {
  READINESS_COOKIE,
  READINESS_TTL,
  issueReadiness,
} from "@/lib/cloud/readiness-receipt";
export const dynamic = "force-dynamic";
export const maxDuration = 60;
export async function POST(request: Request) {
  try {
    assertWrite(request);
    const { db, user } = await authenticated();
    const {
      data: { session },
    } = await db.auth.getSession();
    if (!session?.refresh_token || !session.access_token)
      throw new Error("UNAUTHENTICATED");
    const evidence = await verifyCloudReadiness(
      db,
      user.id,
      session.access_token,
      {
        url: process.env.NEXT_PUBLIC_SUPABASE_URL!,
        key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      },
    );
    (await cookies()).set(
      READINESS_COOKIE,
      issueReadiness(user.id, session.refresh_token),
      {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: READINESS_TTL,
      },
    );
    return Response.json(
      { ready: true, ...evidence },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (e) {
    if (e instanceof ReadinessError)
      return Response.json(
        { ready: false, step: e.step, error: e.message },
        { status: 503, headers: { "Cache-Control": "private, no-store" } },
      );
    return failure(e);
  }
}
