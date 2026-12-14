import { authenticated, failure } from "@/lib/cloud/server";
import { publishedCurriculumResponse } from "@/lib/curriculum/delivery";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const { db } = await authenticated();
    return publishedCurriculumResponse(async () =>
      db.rpc("read_published_curriculum"),
    );
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHENTICATED")
      return failure(e);
    return Response.json(
      {
        error:
          "Published curriculum failed validation. Your work is unchanged; please retry or report this error.",
      },
      { status: 503, headers: { "Cache-Control": "private, no-store" } },
    );
  }
}
