import health from "../../content/video-health.json";

/**
 * Machine link health for the daily video placements.
 *
 * A "live-confirmed" record only means YouTube's public oEmbed endpoint still
 * resolved the id and returned the title/author below. It is NOT a watch, a
 * playback proof, a caption check or a regional availability test. Those remain
 * human tasks (`docs/review/README.md`).
 */
export type VideoHealth = {
  id: string;
  title: string;
  author: string;
  status: "live-confirmed" | "earlier-record";
  checked: string;
};
export type VideoHealthFile = {
  format: 1;
  checked: string;
  method: string;
  videos: VideoHealth[];
};

const text = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0 && value.length <= 400;
const date = (value: unknown): value is string =>
  typeof value === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(`${value}T00:00:00Z`));

export function validateVideoHealth(value: unknown) {
  const file = value as VideoHealthFile;
  if (
    !file ||
    file.format !== 1 ||
    !date(file.checked) ||
    !text(file.method) ||
    !Array.isArray(file.videos) ||
    file.videos.length > 200
  )
    throw new Error("Invalid video health file");
  const ids = new Set<string>();
  for (const video of file.videos) {
    if (
      !video ||
      !text(video.id) ||
      ids.has(video.id) ||
      !text(video.title) ||
      !text(video.author) ||
      !date(video.checked) ||
      !["live-confirmed", "earlier-record"].includes(video.status)
    )
      throw new Error(`Invalid video health record: ${video?.id}`);
    ids.add(video.id);
  }
}

validateVideoHealth(health);
const file = health as VideoHealthFile;
const byId = new Map(file.videos.map((video) => [video.id, video]));

export const videoHealthChecked = file.checked;
export const videoHealthMethod = file.method;
export const videoHealth: VideoHealth[] = file.videos;
export function videoHealthFor(id: string): VideoHealth | undefined {
  const video = byId.get(id);
  return video ? { ...video } : undefined;
}
export function videoIdsWithoutHealth(ids: string[]): string[] {
  return ids.filter((id) => !byId.has(id));
}
