import { validateBeginner } from "./beginner";
import { validateSupplements } from "./supplements";
import type { Lesson, stages as authoredStages } from "../curriculum";
export type Stage = (typeof authoredStages)[number];
export type Catalog = {
  format: 1;
  stages: Stage[];
  lessons: Lesson[];
  order: string[];
  prerequisites: Record<string, string[]>;
  versions: Record<string, number>;
};
type Row = {
  id: string;
  stage_id: number;
  title: string;
  position: number;
  revision: number;
  prerequisite_ids: string[];
  content: Lesson;
};
export type PublishedSnapshot = {
  stages: { id: number; title: string; position: number; content: Stage }[];
  lessons: Row[];
};
const text = (v: unknown) => typeof v === "string" && v.trim().length > 0;
const texts = (v: unknown, min = 1): v is string[] =>
  Array.isArray(v) && v.length >= min && v.every(text);
const safeURL = (v: unknown) => {
  try {
    const u = new URL(String(v));
    return u.protocol === "https:" && !u.username && !u.password;
  } catch {
    return false;
  }
};
export function validateCatalog(value: unknown): asserts value is Catalog {
  const c = value as Catalog;
  if (
    !c ||
    c.format !== 1 ||
    !Array.isArray(c.stages) ||
    !Array.isArray(c.lessons) ||
    !Array.isArray(c.order) ||
    !c.prerequisites ||
    !c.versions
  )
    throw new Error("Invalid curriculum catalog");
  if (c.lessons.length > 3000 || c.stages.length > 200)
    throw new Error("Curriculum is too large");
  const stageIds = new Set<number>();
  for (const s of c.stages) {
    if (
      !Number.isSafeInteger(s.id) ||
      s.id < 1 ||
      stageIds.has(s.id) ||
      ![
        "title",
        "short",
        "description",
        "color",
        "icon",
        "topics",
        "project",
      ].every((k) => text(s[k as keyof Stage]))
    )
      throw new Error("Invalid curriculum stage");
    stageIds.add(s.id);
  }
  const ids = new Set<string>(),
    days = new Set<number>();
  for (const l of c.lessons) {
    if (
      !l ||
      !text(l.id) ||
      !/^[a-z0-9-]{1,100}$/.test(l.id) ||
      ids.has(l.id) ||
      !stageIds.has(l.stage) ||
      !Number.isSafeInteger(l.day) ||
      l.day < 1 ||
      days.has(l.day)
    )
      throw new Error("Invalid or duplicate lesson identity");
    ids.add(l.id);
    days.add(l.day);
    if (
      ![
        "title",
        "simple",
        "detailed",
        "assignment",
        "question",
        "answer",
        "prerequisites",
        "adult",
        "young",
        "shared",
        "research",
        "submission",
      ].every((k) => text(l[k as keyof Lesson])) ||
      !texts(l.objectives) ||
      !texts(l.steps) ||
      !texts(l.criteria) ||
      l.criteria.length !== 3 ||
      !texts(l.reflection) ||
      !Array.isArray(l.terms) ||
      !l.terms.length ||
      l.terms.some((t) => !text(t.term) || !text(t.definition)) ||
      !safeURL(l.reading) ||
      (l.video !== null && !/^[A-Za-z0-9_-]{11}$/.test(l.video))
    )
      throw new Error(`Incomplete lesson content: ${l.id}`);
    if (l.beginner !== undefined) validateBeginner(l.beginner);
    if (l.supplements !== undefined) validateSupplements(l.supplements, l.id);
    const w = l.workshop;
    if (
      w &&
      (!text(w.example) ||
        !text(w.observe) ||
        !text(w.segment) ||
        !w.visual ||
        !text(w.visual.caption) ||
        !Array.isArray(w.visual.poses) ||
        w.visual.poses.length < 2 ||
        w.visual.poses.some(
          (p) =>
            !text(p.label) || !Number.isFinite(p.x) || !Number.isFinite(p.y),
        ))
    )
      throw new Error("Invalid workshop visual");
    if (
      !Number.isSafeInteger(c.versions[l.id]) ||
      c.versions[l.id] < 1 ||
      !Array.isArray(c.prerequisites[l.id]) ||
      !c.prerequisites[l.id].every(text)
    )
      throw new Error("Missing lesson revision or prerequisites");
  }
  if (
    c.order.length !== ids.size ||
    new Set(c.order).size !== ids.size ||
    c.order.some((id) => !ids.has(id))
  )
    throw new Error("Curriculum order does not match lessons");
  for (const id of c.order) {
    for (const prerequisite of c.prerequisites[id])
      if (
        !ids.has(prerequisite) ||
        c.order.indexOf(prerequisite) >= c.order.indexOf(id)
      )
        throw new Error(`Missing, cyclic or out-of-order prerequisite: ${id}`);
  }
  // Next is derived from the published ordering, never trusted from a stale authored document.
  for (let i = 0; i < c.order.length; i++)
    if (
      c.lessons.find((l) => l.id === c.order[i])?.next !==
      (c.order[i + 1] || null)
    )
      throw new Error("Invalid lesson next link");
}
export function decodePublishedSnapshot(value: unknown): Catalog {
  const snapshot = value as PublishedSnapshot;
  if (
    !snapshot ||
    !Array.isArray(snapshot.stages) ||
    !Array.isArray(snapshot.lessons)
  )
    throw new Error("Invalid database curriculum response");
  const stages = [...snapshot.stages].sort((a, b) => a.position - b.position);
  const rows = [...snapshot.lessons].sort((a, b) => a.position - b.position);
  if (
    new Set(rows.map((r) => r.position)).size !== rows.length ||
    new Set(stages.map((r) => r.position)).size !== stages.length
  )
    throw new Error("Duplicate curriculum ordering");
  for (const s of stages)
    if (s.id !== s.content?.id || s.title !== s.content?.title)
      throw new Error("Stage identity does not match published content");
  const lessons = rows.map((r, i) => {
    if (
      r.id !== r.content?.id ||
      r.stage_id !== r.content?.stage ||
      r.title !== r.content?.title
    )
      throw new Error("Lesson identity does not match published content");
    return { ...r.content, next: rows[i + 1]?.id || null };
  });
  const catalog: Catalog = {
    format: 1,
    stages: stages.map((s) => s.content),
    lessons,
    order: rows.map((r) => r.id),
    prerequisites: Object.fromEntries(
      rows.map((r) => [r.id, r.prerequisite_ids]),
    ),
    versions: Object.fromEntries(rows.map((r) => [r.id, r.revision])),
  };
  validateCatalog(catalog);
  return catalog;
}
