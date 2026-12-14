import { decodePublishedSnapshot } from "./catalog";

/** Shared by the authenticated route and database integration tests. Never falls back to bundled lessons. */
export async function publishedCurriculumResponse(
  load: () => Promise<{ data: unknown; error: unknown }>,
) {
  const headers = { "Cache-Control": "private, no-store" };
  try {
    const { data, error } = await load();
    if (error)
      return Response.json(
        {
          error:
            "Published lessons could not be retrieved. Retry the curriculum load; your work is unchanged.",
        },
        { status: 503, headers },
      );
    return Response.json(decodePublishedSnapshot(data), { headers });
  } catch {
    return Response.json(
      {
        error:
          "Published curriculum failed validation. Your work is unchanged; please retry or report this error.",
      },
      { status: 503, headers },
    );
  }
}
