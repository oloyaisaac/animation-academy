export type DialogueCue = {
  frame: number;
  speaker: string;
  shape: string;
  note: string;
};
export const mouthShapes = [
  "Rest",
  "Closed M/B/P",
  "Open vowel",
  "Narrow vowel",
  "Rounded",
  "F/V contact",
] as const;
export function parseDialogueCues(text: string, fps: number) {
  if (!Number.isFinite(fps) || fps < 1 || fps > 120)
    throw new Error("Use an FPS between 1 and 120.");
  const lines = text.trim().split("\n");
  if (!text.trim() || lines.length > 500)
    throw new Error("Enter 1–500 cue rows.");
  const cues = lines.map((line) => {
    const [frame, speaker, shape, note, ...extra] = line
      .split("|")
      .map((s) => s.trim());
    const n = Number(frame);
    if (
      extra.length ||
      !frame ||
      !Number.isSafeInteger(n) ||
      n < 0 ||
      n > 100000 ||
      !speaker ||
      speaker.length > 100 ||
      !mouthShapes.includes(shape as (typeof mouthShapes)[number]) ||
      !note ||
      note.length > 1000
    )
      throw new Error(
        "Use frame | speaker | listed mouth shape | listening note, with whole nonnegative frames.",
      );
    return { frame: n, speaker, shape, note };
  });
  if (cues.some((c, i) => i > 0 && c.frame < cues[i - 1].frame))
    throw new Error("Keep cues in chronological frame order.");
  if (
    new Set(cues.map((c) => `${c.frame}:${c.speaker.toLowerCase()}`)).size !==
    cues.length
  )
    throw new Error("Use one cue per speaker at each frame.");
  return cues.map((c) => ({ ...c, seconds: c.frame / fps }));
}
