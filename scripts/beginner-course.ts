/** Generate a reviewable additive course update. Never connects to a hosted DB. */
import { readFileSync, writeFileSync } from "node:fs";
import { beginnerLessons } from "../src/lib/curriculum/beginner";
import { type Catalog, validateCatalog } from "../src/lib/curriculum/catalog";
import { draftSQL } from "../src/lib/curriculum/editorial";
const base = JSON.parse(
  readFileSync("content/curriculum-v5-batch01.json", "utf8"),
) as Catalog;
const next = structuredClone(base);
validateCatalog(base);
const sql: string[] = [];
for (const lesson of next.lessons) {
  lesson.beginner = structuredClone(beginnerLessons[lesson.id]);
  for (const study of lesson.supplements?.studies ?? []) {
    if (!beginnerLessons[study.id])
      throw new Error(`Missing study pack: ${study.id}`);
    study.beginner = structuredClone(beginnerLessons[study.id]);
  }
  const fragment = draftSQL(base, lesson, {
    position: base.order.indexOf(lesson.id) + 1,
    prerequisites: base.prerequisites[lesson.id],
    expectedLatest: base.versions[lesson.id],
    publish: true,
  });
  sql.push(fragment.replace(/^begin;\n/, "").replace(/commit;\n$/, ""));
  next.versions[lesson.id]++;
}
validateCatalog(next);
const ids = new Set(
  next.lessons.flatMap((l) => [
    l.id,
    ...(l.supplements?.studies ?? []).map((s) => s.id),
  ]),
);
if (ids.size !== 80)
  throw new Error(`Expected 80 study days, found ${ids.size}`);
writeFileSync(
  "content/curriculum-v6-beginner-course.json",
  JSON.stringify(next) + "\n",
);
writeFileSync(
  "content/beginner-course.sql",
  "-- Apply batch01 first; atomic reviewed content update only, no learner-table operations.\nbegin;\n" +
    sql.join("\n") +
    "commit;\n",
);
console.log(
  "Validated 30 core / 50 advanced packs; atomic publication SQL prepared, NOT executed.",
);
