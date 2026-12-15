import { writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { authoredCatalog } from "../src/lib/curriculum/authored";
import { attachSupplements } from "../src/lib/curriculum/supplements";
import { validateCatalog } from "../src/lib/curriculum/catalog";
const base = authoredCatalog();
const lessons = base.lessons.map(attachSupplements);
const c = {
  ...base,
  lessons,
  versions: Object.fromEntries(
    lessons.map((l) => [l.id, l.supplements ? 2 : 1]),
  ),
};
validateCatalog(c);
const bytes = JSON.stringify(c) + "\n";
writeFileSync("content/curriculum-v2.json", bytes);
console.log(
  createHash("sha256").update(bytes).digest("hex"),
  Buffer.byteLength(bytes),
  "bytes",
);
writeFileSync(
  "supabase/seeds/curriculum-v2.sql",
  `-- Append-only publication; review JSON checksum before applying.\nselect public.publish_curriculum_supplements('${bytes.trim().replaceAll("'", "''")}'::jsonb);\n`,
);
