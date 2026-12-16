import {
  beginnerLessons,
  validateBeginner,
  type BeginnerLesson,
} from "./beginner";
import {
  casesForLesson,
  validateWorkedCases,
  type WorkedCase,
} from "../worked-cases";
import type { Lesson } from "../curriculum";
import { designStudies, type DesignStudy } from "../design-studies";
import { storyStudies } from "../story-lab";
import { promptLessons, promptTemplates } from "../prompt-centre";
import { learningResources, type LearningResource } from "../resources";
export type PublishedStudy = DesignStudy & {
  beginner?: BeginnerLesson;
  glossaryTerms: string[];
  sources: LearningResource[];
  assessment: { transfer: string; guidance: string; anchors: string[] };
};
export type Supplements = {
  format: 1;
  workedCases?: WorkedCase[];
  studies: PublishedStudy[];
  promptLessons: typeof promptLessons;
  promptTemplates: typeof promptTemplates;
};
const terms: Record<number, string[]> = {
  6: ["Conflict", "Protagonist", "Beat"],
  7: ["Silhouette", "Proportion", "Turnaround"],
  8: ["Composition", "Value grouping", "Palette"],
  9: ["World rule", "Version"],
  10: ["Storyboard", "Animatic", "Screen direction"],
  12: ["Reference image", "Image selection", "Provenance"],
  13: ["Invariant", "Identity drift", "Seed"],
  14: ["Morphing", "Temporal consistency", "Review log"],
  15: ["Walk cycle", "Contact pose", "Spacing"],
  16: ["Anticipation", "Follow-through", "Staging"],
  17: ["Body language", "Eye line", "Acting choice"],
  18: ["Motion prompt", "Locked camera", "Temporal consistency"],
  19: ["Dialogue intention", "Room tone"],
  20: ["Viseme", "Lip-sync"],
  21: ["Mix", "Ambience", "Licence"],
  22: ["Image-to-video", "Handle", "Resolution"],
  23: ["Rough cut", "Timeline", "Transition"],
  24: ["Codec", "Container", "Safe margin"],
  25: ["Onion skin", "Rig", "Rendering"],
  26: ["Pipeline", "Dependency", "Handoff"],
  27: ["Conflict", "World rule", "Dependency"],
  28: ["Pipeline", "Continuity", "Rendering"],
  29: ["Rights ledger", "Brand identity", "Distribution"],
  30: ["Review log", "Version", "Rights ledger"],
};
export function supplementsFor(id: string): Supplements | undefined {
  const studies: DesignStudy[] = [
    ...storyStudies.map((s) => ({
      ...s,
      task: 6,
      deliverable: s.criteria.join(" "),
    })),
    ...designStudies,
  ].filter((s) => s.lessonId === id);
  if (!studies.length && id !== "day-11") return;
  return {
    format: 1,
    ...(casesForLesson(id).length ? { workedCases: casesForLesson(id) } : {}),
    studies: studies.map((s) => ({
      ...s,
      ...(beginnerLessons[s.id] ? { beginner: beginnerLessons[s.id] } : {}),
      glossaryTerms: (terms[s.task] ?? ["Review log"]).filter(
        (t) => t !== "Continuity",
      ),
      sources: learningResources.filter((r) => r.lessonIds.includes(id)),
      assessment: {
        transfer: `Apply this study to a different original scene. Which decision would you change, which evidence would justify it, and what would make you reject the result?`,
        guidance: `Address the actual output, not only the terminology. Explain a changed condition, compare an alternative and cite a revision. For this study inspect: ${s.criteria.join(" ")}`,
        anchors: [
          "0 — Missing: no inspectable output or explanation.",
          "1 — Attempt: output exists but criteria or justification are incomplete.",
          "2 — Revised evidence: cite an inspectable output/version, specific criterion observation and tested revision. Household self-assessment only.",
        ],
      },
    })),
    promptLessons: id === "day-11" ? structuredClone(promptLessons) : [],
    promptTemplates: id === "day-11" ? structuredClone(promptTemplates) : [],
  };
}
export function attachSupplements(lesson: Lesson): Lesson {
  const supplements = supplementsFor(lesson.id);
  return supplements ? { ...lesson, supplements } : lesson;
}
export function validateSupplements(value: Supplements, id: string) {
  if (value?.workedCases !== undefined)
    validateWorkedCases(value.workedCases, id);
  if (
    !value ||
    value.format !== 1 ||
    !Array.isArray(value.studies) ||
    value.studies.length > 100 ||
    !Array.isArray(value.promptLessons) ||
    !Array.isArray(value.promptTemplates)
  )
    throw new Error("Invalid published supplements");
  const ids = new Set();
  for (const s of value.studies) {
    if (
      !s ||
      ids.has(s.id) ||
      s.lessonId !== id ||
      !Number.isInteger(s.task) ||
      s.task < 6 ||
      s.task > 30 ||
      ![
        "id",
        "title",
        "teach",
        "example",
        "adult",
        "young",
        "shared",
        "question",
        "answer",
        "deliverable",
      ].every(
        (k) =>
          typeof s[k as keyof PublishedStudy] === "string" &&
          String(s[k as keyof PublishedStudy]).trim(),
      ) ||
      !Array.isArray(s.criteria) ||
      s.criteria.length !== 3 ||
      s.criteria.some((x) => typeof x !== "string" || !x.trim()) ||
      !Array.isArray(s.glossaryTerms) ||
      s.glossaryTerms.some((x) => typeof x !== "string" || !x.trim()) ||
      !Array.isArray(s.sources) ||
      !s.assessment ||
      !s.assessment.transfer ||
      !s.assessment.guidance ||
      !Array.isArray(s.assessment.anchors) ||
      s.assessment.anchors.length !== 3
    )
      throw new Error("Invalid published study");
    if (s.beginner !== undefined) validateBeginner(s.beginner);
    ids.add(s.id);
    for (const r of s.sources) {
      const u = new URL(r.url);
      if (
        u.protocol !== "https:" ||
        !r.title ||
        !r.creator ||
        !r.scope ||
        !r.verified
      )
        throw new Error("Invalid study source");
    }
  }
  for (const l of value.promptLessons)
    if (!l.title || !l.text || !l.adult || !l.young || !l.shared)
      throw new Error("Invalid prompt teaching");
  for (const t of value.promptTemplates)
    if (
      !t.id ||
      !t.template ||
      !t.checks ||
      !t.lessonId ||
      !t.category ||
      !t.purpose ||
      !t.title
    )
      throw new Error("Invalid prompt template");
}
