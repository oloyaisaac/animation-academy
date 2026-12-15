import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { casesForLesson } from "../src/lib/worked-cases";
import { validateCatalog, type Catalog } from "../src/lib/curriculum/catalog";
const c = JSON.parse(
  readFileSync("content/curriculum-v2.json", "utf8"),
) as Catalog;
for (const lesson of c.lessons) {
  const cases = casesForLesson(lesson.id);
  if (cases.length) {
    if (!lesson.supplements) throw new Error("Expected existing supplements");
    lesson.supplements.workedCases = cases;
    c.versions[lesson.id]++;
  }
}
validateCatalog(c);
const bytes = JSON.stringify(c) + "\n";
writeFileSync("content/curriculum-v3.json", bytes);
writeFileSync(
  "supabase/seeds/curriculum-v3.sql",
  `select public.publish_worked_cases('${bytes.trim().replaceAll("'", "''")}'::jsonb);\n`,
);
console.log(
  createHash("sha256").update(bytes).digest("hex"),
  Buffer.byteLength(bytes),
);
