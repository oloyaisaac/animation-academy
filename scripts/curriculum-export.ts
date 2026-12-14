import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { authoredCatalog } from "../src/lib/curriculum/authored";
const data = JSON.stringify(authoredCatalog());
writeFileSync("content/curriculum-v1.json", data + "\n");
mkdirSync("supabase/seeds", { recursive: true });
writeFileSync(
  "supabase/seeds/curriculum-v1.sql",
  `-- Reviewed initial seed only; fails if curriculum already exists.\nselect public.import_initial_curriculum('${data.replaceAll("'", "''")}'::jsonb);\n`,
);
console.log(
  "Exported 12 stages and 30 lessons. SHA256 including final newline:",
  createHash("sha256")
    .update(data + "\n")
    .digest("hex"),
);
