import { saveRecord, type RecordData } from "./studio";

export const finishLessons = ["day-23", "day-24", "day-27", "day-28", "day-30"];
export const finishRoot = "/examples/finish/";
export const finishScope =
  "54-second original edited short; 84-second Shared Signal S13–16 workprint. Not a finished feature, feature-length screenplay, human approval or learner achievement.";

/** Import ordinary versioned Studio records only. Never changes progress, reviews, or existing records. */
export function finishProjectDrafts(owner: string, existing: RecordData[]) {
  const key = "shared-signal-finish-v1";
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
  const rows = [project, episode];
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
        episode: episode.id,
        order,
        location,
        duration,
        background: finishRoot + "archive-master.png",
        cast: "Mira, Pip, Neri",
        notes: `Feature sequence, not short cut timing. Source revision narrative-draft-1; shot handoff ${finishRoot}production-handoff.md. Review before reuse.`,
      }),
    );
  for (const [name, seconds] of [
    ["episode", 54],
    ["feature-workprint", 84],
  ] as const)
    rows.push(
      draft("assembly", `${name}: supplied example picture edit and mix`, {
        project: project.id,
        episode: episode.id,
        editStatus: "Rough cut",
        format: "Horizontal 16:9",
        clipOrder: finishRoot + `${name}-timeline.json`,
        exportSettings: `960×540 /24fps /${seconds}s /H.264 +AAC. Native Blender PICTURE edit; external WAV stems (headless build lacks Audaspace).`,
        notes: `Review export: ${finishRoot}${name}.mp4; editable source ${finishRoot}shared-signal-source.zip; not an approved learner export.`,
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
          "No Passed review or capstone decision is imported. Full feature screenplay remains a condensed narrative draft, not feature-length or production lock.",
      },
    ),
  );
  return rows;
}
