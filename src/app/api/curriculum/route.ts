import { authenticated, failure } from "@/lib/cloud/server";
import { decodePublishedSnapshot } from "@/lib/curriculum/catalog";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const { db } = await authenticated();
    const { data, error } = await db.rpc("read_published_curriculum");
    if (error)
      return Response.json(
        {
          error:
            "Published lessons could not be retrieved. Retry the curriculum load; your work is unchanged.",
        },
        { status: 503, headers: { "Cache-Control": "private, no-store" } },
      );
    const catalog = decodePublishedSnapshot(data);
    return Response.json(catalog, {
      headers: { "Cache-Control": "private, no-store" },
    });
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
