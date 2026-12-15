import { saveRecord, type RecordData } from "./studio";

export const finishLessons = ["day-20", "day-21", "day-23", "day-24"];
export const finishRoot = "/examples/finish-v2/";
export const finishScope =
  "Finished54-second original limited-animation short; full feature-development screenplay/design handoff plus84-second draft1 representative workprint. Not a finished feature, measured feature runtime, independent approval or learner achievement.";

/** Import ordinary versioned Studio records only. Never changes progress, reviews, or existing records. */
export function finishProjectDrafts(owner: string, existing: RecordData[]) {
  const key = "shared-signal-finish-v2";
  if (existing.some((r) => r.owner === owner && r.exampleImport === key))
    return [];
  const draft = (
    kind: string,
    title: string,
    fields: Record<string, unknown> = {},
  ) =>
    saveRecord(undefined, {
      kind,
      title,
      owner,
      status: "Draft",
      exampleImport: key,
      notes: finishScope,
      ...fields,
    });
  const project = draft(
    "projects",
    "Worked example: Three Places / Shared Signal",
    {
      description: finishScope,
      genre: "Original community fantasy",
      audience: "Family learning",
      style: "Limited 2D vector-puppet course example",
    },
  );
  const episode = draft(
    "episodes",
    "Three Places, One Question — example edit",
    {
      project: project.id,
      duration: 54,
      synopsis:
        "Mira tests visibility from a beacon, discovers reflection at the workbench, compares the actual work positions and tries a local relay. Neri's maintenance question opens the next story.",
      script: finishRoot + "short-script.md",
      cast: "Mira, Pip, Neri",
      voiceRequirements:
        "Original local non-cloned robot voices, not cast performers.",
    },
  );
  const feature = draft(
    "episodes",
    "The Shared Signal — full development screenplay revision2",
    {
      project: project.id,
      synopsis:
        "Mira trades central control for local acknowledgment; garden collection, Pip's promise/capacity and Neri's record-keeping arcs are fully written through the ending.",
      script: finishRoot + "the-shared-signal-revision-2.fountain",
      notes:
        "Full authored development screenplay,15241words/64scenes.67minute blocking estimate is not measured feature runtime. Actual84second draft1 workprint is a separate adaptation, not the full script or revision2 footage.",
    },
  );
  const rows = [project, episode, feature];
  const scenes = [
    [13, "Beacon test", "landing", 21],
    [14, "Work-position reflection", "workshop", 14],
    [15, "Route-card comparison", "overhead map", 21],
    [16, "Three local lamps", "archive", 28],
  ] as const;
  for (const [order, title, location, duration] of scenes)
    rows.push(
      draft("scenes", `S${order}: ${title} — feature workprint`, {
        project: project.id,
        episode: feature.id,
        order,
        location,
        duration,
        background:
          "/examples/finish/feature-workprint-board-" +
          { 13: "01", 14: "04", 15: "06", 16: "09" }[order] +
          ".png",
        cast: "Mira, Pip, Neri",
        notes: `Feature sequence, not short cut timing. Footage revision narrative-draft-1; new screenplay development-draft-2 requires retake decisions in ${finishRoot}development-review.md. Review before reuse.`,
      }),
    );
  for (const [name, seconds] of [
    ["episode", 54],
    ["feature-workprint", 84],
  ] as const)
    rows.push(
      draft("assembly", `${name}: supplied example picture edit and mix`, {
        project: project.id,
        episode: name === "episode" ? episode.id : feature.id,
        editStatus: name === "episode" ? "Exported" : "Rough cut",
        format: "Horizontal 16:9",
        clipOrder:
          (name === "episode" ? finishRoot : "/examples/finish/") +
          `${name}-timeline.json`,
        exportSettings: `960×540 /24fps /${seconds}s /H.264 +AAC. Native Blender PICTURE edit; external ${name === "episode" ? "48kHz stereo lossless FLAC" : "WAV"} stems (headless build lacks Audaspace).`,
        notes: `Review export: ${name === "episode" ? finishRoot : "/examples/finish/"}${name}.mp4; editable source ${finishRoot}final-source.zip (short) or /examples/finish/shared-signal-source.zip (feature workprint); no approved learner export.`,
      }),
    );
  rows.push(
    draft(
      "tasks",
      "Review actual short and sequence before approving your own version",
      {
        project: project.id,
        episode: episode.id,
        pipeline: "Quality review",
        blocked:
          "Watch/listen, read QA and revise one shot; named household review required for learner gate.",
        notes:
          "No Passed review or capstone decision is imported. Full development screenplay revision2 supplied; actual feature runtime, whole-film production lock and release are not asserted.",
      },
    ),
  );
  return rows;
}
