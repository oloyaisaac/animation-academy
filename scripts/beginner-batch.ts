/** Additive editorial artifact. Does not connect to or mutate a hosted database. */
import { readFileSync, writeFileSync } from "node:fs";
import first from "../content/beginner-lessons-01.json";
import type { BeginnerLesson } from "../src/lib/curriculum/beginner";
const beginnerLessons = first as Record<string, BeginnerLesson>;
import { type Catalog, validateCatalog } from "../src/lib/curriculum/catalog";
import { draftSQL } from "../src/lib/curriculum/editorial";
const base = JSON.parse(
  readFileSync("content/curriculum-v4.json", "utf8"),
) as Catalog;
validateCatalog(base);
const candidate = structuredClone(base);
const statements: string[] = [
  "-- Reviewed batch 01; expected baseline is curriculum-v4. Does not touch learner tables.",
];
for (const [id, beginner] of Object.entries(beginnerLessons)) {
  const lesson = candidate.lessons.find((l) => l.id === id)!;
  lesson.beginner = beginner;
  statements.push(
    draftSQL(base, lesson, {
      position: base.order.indexOf(id) + 1,
      prerequisites: base.prerequisites[id],
      expectedLatest: base.versions[id],
      publish: true,
    }),
  );
  candidate.versions[id]++;
}
validateCatalog(candidate);
// One atomic transaction across all three lessons; conflicts roll back the batch.
const sql = statements
  .join("\n")
  .replaceAll("begin;\n", "")
  .replaceAll("commit;\n", "");
writeFileSync(
  "content/curriculum-v5-batch01.json",
  JSON.stringify(candidate) + "\n",
);
writeFileSync("content/beginner-batch01.sql", "begin;\n" + sql + "\ncommit;\n");
console.log(
  "Wrote additive v5 batch candidate and atomic conflict-checked SQL; no database operation executed.",
);
