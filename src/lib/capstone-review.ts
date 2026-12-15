import type { RecordData } from "./studio";
export const capstoneGates = [
  {
    id: "short-story",
    path: "Short",
    title: "Original concept and complete script",
  },
  {
    id: "short-design",
    path: "Short",
    title: "Identity and environment references",
  },
  {
    id: "short-boards",
    path: "Short",
    title: "Complete boards and timed animatic",
  },
  {
    id: "short-production",
    path: "Short",
    title: "Actual picture/voice/sound outputs",
  },
  {
    id: "short-edit",
    path: "Short",
    title: "Edited film and review revisions",
  },
  {
    id: "short-delivery",
    path: "Short",
    title: "Both exports, captions, rights and archive",
  },
  {
    id: "feature-story",
    path: "Feature",
    title: "Full story development and screenplay",
  },
  {
    id: "feature-package",
    path: "Feature",
    title: "Bibles, boards, budget, schedule and risks",
  },
  {
    id: "feature-test",
    path: "Feature",
    title: "Representative sequence feasibility",
  },
  {
    id: "feature-production",
    path: "Feature",
    title: "Reviewed production milestone",
  },
  {
    id: "feature-post",
    path: "Feature",
    title: "Workprint, film QA and delivery plan",
  },
] as const;
export type CapstoneGateReview = {
  id: string;
  recordId: string;
  version: number;
  decision: "Open" | "Needs revision" | "Household reviewed";
  note: string;
};
export function emptyCapstoneReview(): CapstoneGateReview[] {
  return capstoneGates.map((g) => ({
    id: g.id,
    recordId: "",
    version: 0,
    decision: "Open",
    note: "",
  }));
}
export function validateCapstoneReview(
  rows: CapstoneGateReview[],
  records?: RecordData[],
  learner?: string,
) {
  if (
    !Array.isArray(rows) ||
    rows.length !== capstoneGates.length ||
    rows.some(
      (r, i) =>
        !r ||
        r.id !== capstoneGates[i].id ||
        typeof r.recordId !== "string" ||
        r.recordId.length > 200 ||
        !Number.isSafeInteger(r.version) ||
        r.version < 0 ||
        typeof r.note !== "string" ||
        r.note.length > 5000 ||
        !["Open", "Needs revision", "Household reviewed"].includes(r.decision),
    )
  )
    throw new Error("Keep all short and feature gates with valid values.");
  for (const r of rows) {
    if (
      r.decision === "Household reviewed" &&
      (!r.recordId || r.version < 1 || r.note.trim().length < 20)
    )
      throw new Error(
        "Household review requires a saved evidence version and specific observation (20 characters).",
      );
    if (records && r.recordId) {
      const evidence = records.find(
        (e) =>
          e.id === r.recordId && (e.owner === learner || e.owner === "shared"),
      );
      if (!evidence)
        throw new Error(
          "Choose accessible evidence belonging to this learner or shared work.",
        );
      if (r.decision === "Household reviewed" && evidence.version !== r.version)
        throw new Error(
          "Evidence changed since review. Select the latest version and review again.",
        );
    }
  }
  return {
    short: rows.filter(
      (r) => r.id.startsWith("short-") && r.decision === "Household reviewed",
    ).length,
    feature: rows.filter(
      (r) => r.id.startsWith("feature-") && r.decision === "Household reviewed",
    ).length,
  };
}
