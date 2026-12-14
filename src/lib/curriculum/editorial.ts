import { type Catalog, validateCatalog } from "./catalog";
import type { Lesson } from "../curriculum";
const literal = (s: string) => `'${s.replaceAll("'", "''")}'`;
export function draftSQL(
  base: Catalog,
  lesson: Lesson,
  options: {
    position: number;
    prerequisites: string[];
    expectedLatest: number;
    publish?: boolean;
  },
) {
  validateCatalog(base);
  if (
    !Number.isSafeInteger(options.position) ||
    options.position < 1 ||
    !Number.isSafeInteger(options.expectedLatest) ||
    options.expectedLatest < 0
  )
    throw new Error("Invalid position or expected latest revision");
  const old = base.lessons.find((l) => l.id === lesson.id);
  if (old && old.day !== lesson.day)
    throw new Error("Existing day label is immutable");
  const order = base.order.filter((id) => id !== lesson.id);
  order.splice(options.position - 1, 0, lesson.id);
  if (options.position > order.length)
    throw new Error("Position must be within the published sequence");
  // CLI does not silently renumber other rows. Reorder collisions require an explicit reviewed migration.
  if (old && base.order.indexOf(old.id) + 1 !== options.position)
    throw new Error(
      "Reordering existing lessons requires a reviewed position migration",
    );
  if (!old && options.position !== order.length)
    throw new Error(
      "Append new lessons; insertion requires a reviewed position migration",
    );
  const lessons = [
    ...structuredClone(base.lessons.filter((l) => l.id !== lesson.id)),
    structuredClone(lesson),
  ];
  for (let i = 0; i < order.length; i++)
    lessons.find((l) => l.id === order[i])!.next = order[i + 1] || null;
  const candidate: Catalog = {
    ...base,
    lessons,
    order,
    prerequisites: {
      ...base.prerequisites,
      [lesson.id]: options.prerequisites,
    },
    versions: { ...base.versions, [lesson.id]: options.expectedLatest + 1 },
  };
  validateCatalog(candidate);
  const expectedPublished = base.versions[lesson.id] || 0;
  if (options.expectedLatest < expectedPublished)
    throw new Error("Latest revision cannot precede published revision");
  const sql = `begin;\nselect public.save_curriculum_draft(${literal(JSON.stringify(lesson))}::jsonb,${options.position},array[${options.prerequisites.map(literal).join(",")}]::text[],${expectedPublished},${options.expectedLatest});\n`;
  return (
    sql +
    (options.publish
      ? `select public.publish_curriculum_revision(${literal(lesson.id)},${options.expectedLatest + 1},${expectedPublished});\n`
      : "-- Draft only. Learners continue seeing the previous published revision.\n") +
    "commit;\n"
  );
}
