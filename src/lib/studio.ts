export const pipeline = [
  "Idea",
  "Story development",
  "Scriptwriting",
  "Script approved",
  "Character preparation",
  "Storyboarding",
  "Asset generation",
  "Animation generation",
  "Voice and audio",
  "Video editing",
  "Quality review",
  "Approved",
  "Published",
];
export const qualityChecks = [
  "Character consistency",
  "Character proportions",
  "Visual continuity",
  "Scene continuity",
  "Audio quality",
  "Lip-sync",
  "Video quality",
  "Dialogue clarity",
  "Story quality",
  "Copyright compliance",
  "Export quality",
];
export type RecordData = {
  id: string;
  kind: string;
  title: string;
  project: string;
  episode: string;
  character: string;
  status: string;
  created: string;
  updated: string;
  version: number;
  history: { version: number; data: Record<string, unknown>; saved: string }[];
  [key: string]: unknown;
};
export type Field = {
  key: string;
  label: string;
  type?:
    | "text"
    | "textarea"
    | "number"
    | "date"
    | "select"
    | "file"
    | "project"
    | "episode"
    | "character"
    | "scene";
  options?: string[];
  required?: boolean;
};
export type Module = {
  id: string;
  title: string;
  singular: string;
  description: string;
  fields: Field[];
};
const f = (
  key: string,
  label: string,
  type: Field["type"] = "text",
  options?: string[],
): Field => ({ key, label, type, options });
const rel = [
  f("project", "Project", "project"),
  f("episode", "Episode", "episode"),
  f("character", "Character", "character"),
];
const file = f("file", "Attach file (max 40 MB in local preview)", "file");
const notes = f("notes", "Notes", "textarea");
export const modules: Module[] = [
  {
    id: "projects",
    title: "Animation projects",
    singular: "project",
    description: "Original worlds, organized from the very first idea.",
    fields: [
      f("description", "Description", "textarea"),
      f("genre", "Genre"),
      f("style", "Animation style"),
      f("audience", "Target audience"),
      f("team", "Production team"),
      f("mainCharacters", "Main characters"),
      file,
    ],
  },
  {
    id: "series",
    title: "Cartoon series",
    singular: "series",
    description: "A home for your recurring stories, seasons and cast.",
    fields: [
      f("project", "Project", "project"),
      f("description", "Series description", "textarea"),
      f("season", "Season number", "number"),
      f("audience", "Audience"),
      f("team", "Team"),
    ],
  },
  {
    id: "characters",
    title: "Character bible",
    singular: "character",
    description: "One source of truth for every character in your world.",
    fields: [
      f("project", "Project", "project"),
      f("characterId", "Character ID"),
      f("description", "Description", "textarea"),
      f("personality", "Personality", "textarea"),
      f("age", "Character age"),
      f("appearance", "Physical appearance", "textarea"),
      f("proportions", "Height & proportions"),
      f("colours", "Main colours"),
      f("clothing", "Clothing"),
      f("accessories", "Accessories"),
      f("voice", "Voice identity & characteristics"),
      f("strengths", "Strengths"),
      f("weaknesses", "Weaknesses"),
      f("relationships", "Relationships", "textarea"),
      f("backstory", "Background story", "textarea"),
      f("consistency", "Consistency rules", "textarea"),
      f("prompt", "AI generation prompt", "textarea"),
      file,
    ],
  },
  {
    id: "references",
    title: "Character references",
    singular: "reference",
    description: "Keep approved visual identity separate from experiments.",
    fields: [
      ...rel,
      f("category", "Category", "select", [
        "Portrait",
        "Full body",
        "Front view",
        "Side view",
        "Back view",
        "Turnaround",
        "Expression",
        "Action pose",
        "Clothing variation",
      ]),
      f("tags", "Tags (comma separated)"),
      f("designVersion", "Character design version"),
      file,
      notes,
    ],
  },
  {
    id: "episodes",
    title: "Episode scripts",
    singular: "episode",
    description: "From a promising idea to an approved script.",
    fields: [
      f("project", "Project", "project"),
      f("series", "Series name"),
      f("season", "Season", "number"),
      f("number", "Episode number", "number"),
      f("synopsis", "Synopsis", "textarea"),
      f("concept", "Story concept", "textarea"),
      f("script", "Script", "textarea"),
      f("dialogue", "Dialogue", "textarea"),
      f("sceneDescriptions", "Scene descriptions", "textarea"),
      f("cast", "Character appearances"),
      f("voiceRequirements", "Voice requirements"),
      f("soundRequirements", "Sound requirements"),
      f("duration", "Estimated duration (seconds)", "number"),
    ],
  },
  {
    id: "storyboards",
    title: "Storyboards",
    singular: "panel",
    description: "Plan every shot before investing in generation.",
    fields: [
      ...rel,
      f("scene", "Scene", "scene"),
      f("order", "Panel / shot number", "number"),
      f("angle", "Camera angle", "select", [
        "Eye level",
        "High angle",
        "Low angle",
        "Overhead",
      ]),
      f("shot", "Shot size", "select", [
        "Wide",
        "Medium",
        "Close-up",
        "Extreme close-up",
      ]),
      f("camera", "Camera movement"),
      f("action", "Character action", "textarea"),
      f("dialogue", "Dialogue", "textarea"),
      f("duration", "Duration (seconds)", "number"),
      f("transition", "Transition instructions"),
      file,
    ],
  },
  {
    id: "prompts",
    title: "AI prompt library",
    singular: "prompt",
    description: "Save the instructions behind your best creative results.",
    fields: [
      ...rel,
      f("category", "Prompt category", "select", [
        "Character generation",
        "Character consistency",
        "Background",
        "Environment",
        "Image generation",
        "Image-to-video",
        "Text-to-video",
        "Movement",
        "Expression",
        "Camera",
        "Lighting",
        "Voice",
        "Sound effects",
        "Lip-sync",
      ]),
      f("prompt", "Prompt text", "textarea"),
      f("tool", "AI tool"),
      f("settings", "Generation settings", "textarea"),
      f("expected", "Expected result", "textarea"),
      f("actual", "Actual result", "textarea"),
      f("result", "Result", "select", [
        "Untested",
        "Success",
        "Needs revision",
        "Failure",
      ]),
      f("collection", "Collection / template name"),
      file,
      notes,
    ],
  },
  {
    id: "media",
    title: "Generated media",
    singular: "media asset",
    description: "Preview, review and preserve every generation.",
    fields: [
      ...rel,
      f("scene", "Scene", "scene"),
      f("category", "Asset type", "select", [
        "Generated image",
        "Generated clip",
        "Background video",
        "Character animation",
        "Scene sequence",
        "Alternative generation",
      ]),
      f("tool", "AI tool"),
      f("prompt", "Prompt used", "textarea"),
      f("generationDate", "Generation date", "date"),
      f("duration", "Duration (seconds)", "number"),
      f("resolution", "Resolution"),
      f("aspectRatio", "Aspect ratio", "select", [
        "16:9",
        "9:16",
        "1:1",
        "4:3",
        "Other",
      ]),
      f("tags", "Tags"),
      file,
      notes,
    ],
  },
  {
    id: "scenes",
    title: "Scene manager",
    singular: "scene",
    description:
      "Connect shots, characters, sound and movement in story order.",
    fields: [
      ...rel,
      f("order", "Scene number", "number"),
      f("location", "Location"),
      f("cast", "Characters present"),
      f("background", "Background reference"),
      f("dialogue", "Dialogue", "textarea"),
      f("effects", "Sound effects"),
      f("music", "Music"),
      f("camera", "Camera instructions", "textarea"),
      f("duration", "Scene duration (seconds)", "number"),
      notes,
    ],
  },
  {
    id: "audio",
    title: "Voice & audio",
    singular: "audio asset",
    description: "Distinctive voices and carefully organized sound.",
    fields: [
      ...rel,
      f("scene", "Scene", "scene"),
      f("category", "Audio category", "select", [
        "Character voice",
        "Dialogue recording",
        "Narration",
        "Generated voice",
        "Sound effect",
        "Music",
        "Ambience",
        "Final mix",
      ]),
      f("voice", "Intended voice identity"),
      f("description", "Voice description", "textarea"),
      f("consent", "Consent / source licence"),
      f("duration", "Duration (seconds)", "number"),
      f("format", "File format"),
      file,
      notes,
    ],
  },
  {
    id: "assembly",
    title: "Episode assembly",
    singular: "final version",
    description:
      "Manage externally edited versions, exports and delivery assets.",
    fields: [
      ...rel,
      f("clipOrder", "Approved clip IDs in edit order", "textarea"),
      f("editStatus", "Editing status", "select", [
        "Not started",
        "Rough cut",
        "Fine cut",
        "Sound mix",
        "Exported",
      ]),
      f("format", "Delivery format", "select", [
        "Horizontal 16:9",
        "Vertical 9:16",
        "Square 1:1",
      ]),
      f("exportSettings", "Export settings", "textarea"),
      f("subtitles", "Subtitle asset ID"),
      f("thumbnail", "Thumbnail asset ID"),
      f("promo", "Promotional asset IDs"),
      file,
      notes,
    ],
  },
  {
    id: "tasks",
    title: "Production tasks",
    singular: "task",
    description: "A clear next step for every member of your small studio.",
    fields: [
      ...rel,
      f("assignee", "Assignee", "select", [
        "Adult learner",
        "Young creator",
        "Together",
      ]),
      f("due", "Deadline", "date"),
      f("pipeline", "Production step", "select", pipeline),
      f("blocked", "Blocked by"),
      notes,
    ],
  },
  {
    id: "publishing",
    title: "Publishing",
    singular: "publishing record",
    description:
      "Track authorized releases. Nothing is automatically published.",
    fields: [
      ...rel,
      f("platform", "Platform", "select", [
        "YouTube Shorts",
        "YouTube long-form",
        "TikTok",
        "Other",
      ]),
      f("url", "Published HTTPS URL"),
      f("description", "Description", "textarea"),
      f("date", "Publication date", "date"),
      f("views", "Views (entered manually)", "number"),
      f("engagement", "Engagement notes", "textarea"),
      f("thumbnail", "Thumbnail asset ID"),
      notes,
    ],
  },
];
export function canApproveEpisode(record: RecordData) {
  return qualityChecks.every(
    (c) => (record.checks as Record<string, boolean> | undefined)?.[c] === true,
  );
}
export function saveRecord(
  existing: RecordData | undefined,
  values: Partial<RecordData>,
  now = new Date().toISOString(),
): RecordData {
  if (existing?.status === "Approved" || existing?.status === "Published")
    throw new Error(
      "Approved assets are preserved. Create a new version to make changes.",
    );
  const next = {
    id: existing?.id ?? crypto.randomUUID(),
    kind: "projects",
    title: "Untitled",
    project: "",
    episode: "",
    character: "",
    status: "Draft",
    created: now,
    version: 1,
    history: [],
    ...existing,
    ...values,
    updated: now,
  } as RecordData;
  if (
    next.kind === "episodes" &&
    ["Approved", "Published"].includes(next.status) &&
    !canApproveEpisode(next)
  )
    throw new Error(
      "Complete every required quality check before approving an episode.",
    );
  if (next.kind === "publishing" && next.url) {
    try {
      if (new URL(String(next.url)).protocol !== "https:") throw 0;
    } catch {
      throw new Error("Enter a valid HTTPS publishing URL.");
    }
  }
  if (existing) {
    const { history, ...snapshot } = existing;
    next.history = [
      ...history,
      { version: existing.version, data: snapshot, saved: now },
    ];
    next.version = existing.version + 1;
  }
  return next;
}
export function newVersion(record: RecordData): RecordData {
  return {
    ...record,
    id: crypto.randomUUID(),
    status: "Draft",
    version: record.version + 1,
    parentId: record.id,
    title: `${record.title} · revision ${record.version + 1}`,
    created: new Date().toISOString(),
    updated: new Date().toISOString(),
    history: [
      ...record.history,
      {
        version: record.version,
        data: { ...record, history: undefined },
        saved: new Date().toISOString(),
      },
    ],
  };
}
export function validateCompletion(
  answer: string,
  expected: string,
  checks: boolean[],
) {
  return (
    answer.trim().toLowerCase() === expected.trim().toLowerCase() &&
    checks.length === 3 &&
    checks.every(Boolean)
  );
}
