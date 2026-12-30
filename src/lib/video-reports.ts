/**
 * Learner-reported video problems.
 *
 * Stored in this browser only (no server, no account, nothing sent to YouTube or
 * the Academy). A report is a note for the learner's own review and for the
 * editorial re-check routine; it is never a moderation queue and never proof
 * that a video is broken for everyone.
 */
export const videoProblems = [
  "Does not load",
  "Wrong title or creator",
  "Not available where I am",
  "No audio or unusable captions",
  "Content unsuitable",
  "Other",
] as const;
export type VideoProblem = (typeof videoProblems)[number];
export type VideoReport = {
  id: string;
  videoId: string;
  lessonId: string;
  problem: VideoProblem;
  detail: string;
  created: string;
  basis: "learner-reported";
};
export type VideoReportFile = {
  format: 1;
  reports: VideoReport[];
};
export const videoReportsKey = "animation-academy-video-reports";

const text = (value: unknown, max = 600): value is string =>
  typeof value === "string" && value.trim().length > 0 && value.length <= max;

export function validateVideoReports(value: unknown) {
  if (value === undefined || value === null) return;
  const file = value as VideoReportFile;
  if (!file || file.format !== 1 || !Array.isArray(file.reports))
    throw new Error("Invalid saved video reports");
  if (file.reports.length > 200)
    throw new Error("Too many saved video reports");
  for (const report of file.reports) {
    if (
      !report ||
      !text(report.id, 100) ||
      !text(report.videoId, 40) ||
      !text(report.lessonId, 100) ||
      !videoProblems.includes(report.problem) ||
      !text(report.detail) ||
      report.basis !== "learner-reported" ||
      !Number.isFinite(Date.parse(report.created))
    )
      throw new Error("Invalid saved video report");
  }
}

export function createVideoReport(input: {
  videoId: string;
  lessonId: string;
  problem: VideoProblem;
  detail: string;
}): VideoReport {
  if (!videoProblems.includes(input.problem))
    throw new Error("Choose what went wrong with this video.");
  if (!text(input.videoId, 40) || !text(input.lessonId, 100))
    throw new Error("Missing video or lesson reference.");
  if (input.detail.trim().length < 8)
    throw new Error("Describe what you saw in at least a few words.");
  return {
    id: crypto.randomUUID(),
    videoId: input.videoId,
    lessonId: input.lessonId,
    problem: input.problem,
    detail: input.detail.trim().slice(0, 600),
    created: new Date().toISOString(),
    basis: "learner-reported",
  };
}

export function loadVideoReports(storage: Pick<Storage, "getItem">): VideoReport[] {
  try {
    const raw = storage.getItem(videoReportsKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as VideoReportFile;
    validateVideoReports(parsed);
    return parsed.reports;
  } catch {
    return [];
  }
}

export function saveVideoReports(
  storage: Pick<Storage, "setItem">,
  reports: VideoReport[],
): void {
  validateVideoReports({ format: 1, reports });
  storage.setItem(
    videoReportsKey,
    JSON.stringify({ format: 1, reports } satisfies VideoReportFile),
  );
}

export function reportsForVideo(reports: VideoReport[], videoId: string) {
  return reports.filter((report) => report.videoId === videoId);
}

/** Plain-text summary a learner can paste into a message or an evidence note. */
export function reportsAsText(reports: VideoReport[]): string {
  if (!reports.length) return "No saved video reports.";
  return reports
    .map(
      (report) =>
        `${report.created.slice(0, 10)} | ${report.lessonId} | ${report.videoId} | ${report.problem} | ${report.detail}`,
    )
    .join("\n");
}
