// Trusted editorial input / explicit local preview only. Hosted readers request the database.
import { stages, lessons, recommendedLessonIds } from "../curriculum";
import { type Catalog, validateCatalog } from "./catalog";
export function authoredCatalog(): Catalog {
  const prerequisites: Record<string, string[]> = {};
  recommendedLessonIds.forEach((id, i) => {
    prerequisites[id] = i ? [recommendedLessonIds[i - 1]] : [];
  });
  const c: Catalog = {
    format: 1,
    stages: structuredClone(stages),
    lessons: structuredClone(lessons),
    order: [...recommendedLessonIds],
    prerequisites,
    versions: Object.fromEntries(lessons.map((l) => [l.id, 1])),
  };
  validateCatalog(c);
  return c;
}
