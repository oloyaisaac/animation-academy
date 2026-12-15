import { validateFormDrafts, type FormDrafts } from "../form-drafts";
import {
  validateLearningSystem,
  type LearningSystem,
} from "../learning-system";
import { validateBrain, type BrainState } from "../brain";
import { validateDailyLearning, type DailyLearning } from "../daily-learning";
import {
  validateCapstoneReview,
  type CapstoneGateReview,
} from "../capstone-review";
import {
  validateDeliveryReview,
  type DeliveryReview,
} from "../delivery-review";
import { validateVariantLedger, type VariantReview } from "../image-studies";
import { validateResourceBookmarks } from "../resources";
import { validateGlossaryBookmarks } from "../glossary";
import { validatePreparation, type PreparationState } from "../preparation";
import { validateReviewHistory, type EvidenceReview } from "../learning-review";
import type { RecordData } from "../studio";
export type LearnerProgress = {
  formDrafts?: FormDrafts;
  learningSystem?: LearningSystem;
  brain?: BrainState;
  dailyLearning?: DailyLearning;
  resourceBookmarks?: string[];
  glossaryBookmarks?: string[];
  preparation?: PreparationState;
  evidenceReviews?: EvidenceReview[];
  completed: string[];
  minutes: number;
  answers: Record<string, string>;
  reflections: Record<string, string>;
  dates: string[];
  [key: string]: unknown;
};
export type AcademyState = {
  records: RecordData[];
  profiles: Record<string, LearnerProgress>;
  learner: string;
  theme: "dark" | "light";
};
export function validateState(value: unknown): asserts value is AcademyState {
  const s = value as AcademyState;
  if (
    !s ||
    !Array.isArray(s.records) ||
    s.records.length > 5000 ||
    !s.profiles?.adult ||
    !s.profiles.young
  )
    throw new Error("Unrecognized Academy backup");
  const ids = new Set();
  for (const r of s.records) {
    if (
      !r ||
      typeof r.id !== "string" ||
      !r.kind ||
      !r.title ||
      !Array.isArray(r.history) ||
      !Number.isInteger(r.version) ||
      r.version < 1
    )
      throw new Error("Invalid record in backup");
    if (r.capstoneReview !== undefined)
      validateCapstoneReview(r.capstoneReview as CapstoneGateReview[]);
    if (r.deliveryReview !== undefined)
      validateDeliveryReview(r.deliveryReview as DeliveryReview);
    if (r.identityLedger === true) {
      if (typeof r.masterReference !== "string" || !Array.isArray(r.variants))
        throw new Error("Invalid identity ledger");
      validateVariantLedger(r.masterReference, r.variants as VariantReview[]);
    }
    if (ids.has(r.id)) throw new Error("Duplicate record IDs in backup");
    ids.add(r.id);
  }
  for (const learner of ["adult", "young"])
    validateResourceBookmarks(s.profiles[learner].resourceBookmarks);
  for (const learner of ["adult", "young"])
    validateGlossaryBookmarks(s.profiles[learner].glossaryBookmarks);
  for (const learner of ["adult", "young"])
    validatePreparation(s.profiles[learner].preparation);
  for (const learner of ["adult", "young"])
    validateReviewHistory(s.profiles[learner].evidenceReviews, learner);
  for (const learner of ["adult", "young"])
    validateDailyLearning(s.profiles[learner].dailyLearning);
  for (const learner of ["adult", "young"]) {
    validateLearningSystem(s.profiles[learner].learningSystem, learner);
    validateBrain(s.profiles[learner].brain);
    validateFormDrafts(s.profiles[learner].formDrafts);
  }
  for (const p of [s.profiles.adult, s.profiles.young])
    if (
      !Array.isArray(p.completed) ||
      !Array.isArray(p.dates) ||
      !p.answers ||
      !p.reflections ||
      !Number.isFinite(p.minutes) ||
      p.minutes < 0
    )
      throw new Error("Invalid learner progress");
}
export function canonical(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(canonical).join(",")}]`;
  if (v && typeof v === "object")
    return `{${Object.entries(v)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, x]) => `${JSON.stringify(k)}:${canonical(x)}`)
      .join(",")}}`;
  return JSON.stringify(v);
}
function recordComparison(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(recordComparison);
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value)
        .filter(([k]) => k !== "cloudPath")
        .map(([k, v]) => [k, recordComparison(v)]),
    );
  return value;
}
export function reviewImport(local: AcademyState, cloud: AcademyState) {
  validateState(local);
  validateState(cloud);
  const existing = new Map(cloud.records.map((r) => [r.id, r]));
  const additions: RecordData[] = [];
  const duplicates: string[] = [];
  const conflicts: string[] = [];
  for (const r of local.records) {
    const c = existing.get(r.id);
    if (!c) additions.push(r);
    else if (canonical(recordComparison(c)) === canonical(recordComparison(r)))
      duplicates.push(r.title);
    else conflicts.push(r.title);
  }
  return { additions, duplicates, conflicts };
}
export function mergeProgress(
  local: LearnerProgress,
  cloud: LearnerProgress,
): LearnerProgress {
  // Only an empty cloud profile may accept a local replacement; no ambiguous grading merge.
  const empty = (p: LearnerProgress) =>
    p.completed.length === 0 &&
    p.minutes === 0 &&
    Object.keys(p.answers).length === 0 &&
    Object.keys(p.reflections).length === 0 &&
    p.dates.length === 0 &&
    Object.entries(p).every(
      ([k, v]) =>
        ["completed", "minutes", "answers", "reflections", "dates"].includes(
          k,
        ) ||
        v == null ||
        (Array.isArray(v)
          ? v.length === 0
          : typeof v === "object" && Object.keys(v as object).length === 0),
    );
  if (canonical(local) === canonical(cloud) || empty(local)) return cloud;
  if (!empty(cloud))
    throw new Error(
      "Learner progress conflicts. Export both copies; existing cloud progress will not be overwritten.",
    );
  return local;
}
export function collectFileIds(value: unknown): string[] {
  const ids = new Set<string>();
  const visit = (v: unknown) => {
    if (!v || typeof v !== "object") return;
    if (!Array.isArray(v)) {
      const x = v as Record<string, unknown>;
      if (
        typeof x.id === "string" &&
        typeof x.size === "number" &&
        typeof x.type === "string" &&
        typeof x.name === "string"
      )
        ids.add(x.id);
    }
    for (const x of Object.values(v)) visit(x);
  };
  visit(value);
  return [...ids];
}

export function hasLocalWork(state: AcademyState): boolean {
  const populated = (value: unknown): boolean =>
    Array.isArray(value)
      ? value.length > 0
      : value !== null && typeof value === "object"
        ? Object.keys(value).length > 0
        : typeof value === "number"
          ? value > 0
          : typeof value === "string"
            ? value.length > 0
            : false;
  return (
    state.records.length > 0 ||
    Object.values(state.profiles).some((p) => Object.values(p).some(populated))
  );
}
