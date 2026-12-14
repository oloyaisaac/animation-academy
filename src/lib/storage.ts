// Local-preview adapter. Cloud auth and RLS must be configured before real private use.
export type StoredFile = {
  id: string;
  name: string;
  type: string;
  size: number;
  cloudPath?: string;
};
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open("animation-academy-files", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("files");
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}
export function validateFile(file: Pick<File, "size" | "type">) {
  if (file.size > 40 * 1024 * 1024)
    throw new Error("Files must be no larger than 40 MB.");
  const allowed =
    /^(image\/(png|jpeg|webp|gif)|video\/(mp4|webm|quicktime)|audio\/(mpeg|mp3|wav|x-wav|ogg|mp4|webm)|application\/pdf|text\/(plain|vtt))$/;
  if (!allowed.test(file.type))
    throw new Error(
      "Use PNG, JPG, WebP, GIF, MP4, WebM, MOV, audio, PDF or plain text.",
    );
}
export async function storeFile(file: File): Promise<StoredFile> {
  validateFile(file);
  const db = await openDB();
  const id = crypto.randomUUID();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction("files", "readwrite");
    tx.objectStore("files").put(file, id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
  return { id, name: file.name, type: file.type, size: file.size };
}
export async function loadFile(id: string): Promise<Blob | undefined> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("files");
    const r = tx.objectStore("files").get(id);
    r.onsuccess = () => {
      resolve(r.result);
      db.close();
    };
    r.onerror = () => reject(r.error);
  });
}
export function downloadText(name: string, text: string, type = "text/plain") {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function storeCloudFile(
  file: File,
  id = crypto.randomUUID(),
): Promise<StoredFile> {
  validateFile(file);
  if (file.size > 4 * 1024 * 1024)
    throw new Error(
      "Cloud uploads currently support up to 4 MB per file. Keep larger originals locally until resumable uploads are enabled.",
    );
  const form = new FormData();
  form.set("file", file);
  form.set("id", id);
  const response = await fetch("/api/files", { method: "POST", body: form });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Upload failed");
  return result;
}
export async function loadStoredFile(
  file: StoredFile,
): Promise<Blob | undefined> {
  if (!file.cloudPath) return loadFile(file.id);
  const response = await fetch(
    `/api/files?path=${encodeURIComponent(file.cloudPath)}`,
    { cache: "no-store" },
  );
  if (!response.ok)
    throw new Error("Cloud file unavailable or permission denied");
  return response.blob();
}
