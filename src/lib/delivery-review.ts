export type DeliveryFile = {
  orientation: "Horizontal" | "Vertical";
  reference: string;
  width: number;
  height: number;
  fps: number;
  seconds: number;
  notes: string;
};
export type DeliveryReview = {
  files: DeliveryFile[];
  captions: boolean;
  playback: boolean;
  rights: boolean;
  sourceManifest: string;
};
export function validateDeliveryReview(value: DeliveryReview) {
  if (
    !value ||
    !Array.isArray(value.files) ||
    value.files.length !== 2 ||
    value.files[0].orientation !== "Horizontal" ||
    value.files[1].orientation !== "Vertical"
  )
    throw new Error("Keep one horizontal and one vertical file row.");
  for (const f of value.files) {
    if (
      typeof f.reference !== "string" ||
      !f.reference.trim() ||
      f.reference.length > 2000 ||
      typeof f.notes !== "string" ||
      f.notes.length > 5000 ||
      !Number.isSafeInteger(f.width) ||
      !Number.isSafeInteger(f.height) ||
      f.width < 1 ||
      f.height < 1 ||
      f.width > 16384 ||
      f.height > 16384 ||
      !Number.isFinite(f.fps) ||
      f.fps < 1 ||
      f.fps > 120 ||
      !Number.isFinite(f.seconds) ||
      f.seconds <= 0 ||
      f.seconds > 36000
    )
      throw new Error(
        "Provide output references and valid measured dimensions, FPS and duration for both files.",
      );
    if (
      f.orientation === "Horizontal" ? f.width <= f.height : f.height <= f.width
    )
      throw new Error(
        "Dimensions must match the declared horizontal/vertical orientation.",
      );
  }
  if (
    typeof value.sourceManifest !== "string" ||
    value.sourceManifest.length > 10000 ||
    ![value.captions, value.playback, value.rights].every(
      (v) => typeof v === "boolean",
    )
  )
    throw new Error("Use valid QA declarations and a text source manifest.");
  return [
    ...value.files.flatMap((f) =>
      f.seconds < 30 || f.seconds > 60
        ? [`${f.orientation} runtime is outside the30–60second study target.`]
        : [],
    ),
    ...(!value.captions ? ["Caption review is outstanding."] : []),
    ...(!value.playback ? ["Full-file playback review is outstanding."] : []),
    ...(!value.rights ? ["Rights/privacy review is outstanding."] : []),
    ...(!value.sourceManifest.trim()
      ? ["Source/archive manifest is missing."]
      : []),
  ];
}
export function emptyDeliveryReview(): DeliveryReview {
  return {
    files: [
      {
        orientation: "Horizontal",
        reference: "",
        width: 1920,
        height: 1080,
        fps: 24,
        seconds: 0,
        notes: "",
      },
      {
        orientation: "Vertical",
        reference: "",
        width: 1080,
        height: 1920,
        fps: 24,
        seconds: 0,
        notes: "",
      },
    ],
    captions: false,
    playback: false,
    rights: false,
    sourceManifest: "",
  };
}
