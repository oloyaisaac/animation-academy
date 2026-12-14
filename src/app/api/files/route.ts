import { authenticated, assertWrite, failure } from "@/lib/cloud/server";
import { validateFile } from "@/lib/storage";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  try {
    const { db } = await authenticated();
    const path = new URL(request.url).searchParams.get("path");
    if (!path || path.length > 500 || path.includes(".."))
      throw new Error("Invalid file path");
    const { data, error } = await db.storage
      .from("academy-private")
      .download(path);
    if (error || !data) throw new Error("File unavailable or access denied");
    return new Response(data, {
      headers: {
        "Content-Type": data.type,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
        "Content-Disposition": "attachment",
      },
    });
  } catch (e) {
    return failure(e);
  }
}
export async function POST(request: Request) {
  try {
    assertWrite(request);
    const { db, user } = await authenticated();
    if (Number(request.headers.get("content-length")) > 42 * 1024 * 1024)
      throw new Error("File exceeds 40 MB");
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) throw new Error("Choose a file");
    validateFile(file);
    const id = String(form.get("id") || crypto.randomUUID());
    if (!/^[a-f0-9-]{36}$/.test(id)) throw new Error("Invalid file ID");
    const path = `${user.id}/${id}`;
    // Immutable upload paths make retries idempotent. Verify existing contents byte-for-byte.
    const bytes = await file.arrayBuffer();
    let { error } = await db.storage
      .from("academy-private")
      .upload(path, bytes, { contentType: file.type, upsert: false });
    if (error) {
      const { data: existing } = await db.storage
        .from("academy-private")
        .download(path);
      if (
        !existing ||
        !Buffer.from(await existing.arrayBuffer()).equals(Buffer.from(bytes))
      )
        throw new Error(
          "Upload failed or file ID conflicts. Original files are unchanged.",
        );
    }
    const { data: verified, error: readError } = await db.storage
      .from("academy-private")
      .download(path);
    if (
      readError ||
      !verified ||
      !Buffer.from(await verified.arrayBuffer()).equals(Buffer.from(bytes))
    )
      throw new Error(
        "Upload verification failed. Retry without deleting the original.",
      );
    return Response.json(
      {
        id,
        name: file.name,
        type: file.type,
        size: file.size,
        cloudPath: path,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (e) {
    return failure(e);
  }
}
