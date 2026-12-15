import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { finishFinalCase } from "../src/lib/finish-final-case";
import { validateCatalog, type Catalog } from "../src/lib/curriculum/catalog";
const base = JSON.parse(
  readFileSync("content/curriculum-v3.json", "utf8"),
) as Catalog;
const next = structuredClone(base);
for (const lesson of next.lessons) {
  if (!finishFinalCase.lessonIds.includes(lesson.id)) continue;
  if (!lesson.supplements) throw new Error("Never create replacement lessons");
  lesson.supplements.workedCases = [
    ...(lesson.supplements.workedCases ?? []),
    finishFinalCase,
  ];
  next.versions[lesson.id]++;
}
validateCatalog(next);
const bytes = JSON.stringify(next) + "\n";
writeFileSync("content/curriculum-v4.json", bytes);
const quote = (v: unknown) =>
  "'" + JSON.stringify(v).replaceAll("'", "''") + "'::jsonb";
writeFileSync(
  "supabase/seeds/curriculum-v4.sql",
  `select public.publish_finish_v4(${quote(next)},${quote(base)});\n`,
);
console.log(
  createHash("sha256").update(bytes).digest("hex"),
  Buffer.byteLength(bytes),
);
