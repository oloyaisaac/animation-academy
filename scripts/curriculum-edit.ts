import { readFileSync, writeFileSync } from "node:fs";
import { draftSQL } from "../src/lib/curriculum/editorial";
const args = process.argv.slice(2);
const arg = (key: string) => {
  const i = args.indexOf(key);
  if (i < 0 || !args[i + 1]) throw new Error(`Required: ${key}`);
  return args[i + 1];
};
try {
  const base = JSON.parse(readFileSync(arg("--catalog"), "utf8"));
  const lesson = JSON.parse(readFileSync(arg("--lesson-file"), "utf8"));
  const prerequisiteFlag = args.indexOf("--prerequisites");
  const prerequisites =
    prerequisiteFlag >= 0
      ? JSON.parse(args[prerequisiteFlag + 1])
      : base.prerequisites[lesson.id] || [];
  if (
    !Array.isArray(prerequisites) ||
    !prerequisites.every((x) => typeof x === "string")
  )
    throw new Error("Prerequisites must be a JSON string array");
  const sql = draftSQL(base, lesson, {
    position: Number(arg("--position")),
    prerequisites,
    expectedLatest: Number(arg("--expected-latest")),
    publish: args.includes("--publish"),
  });
  writeFileSync(arg("--out"), sql, { flag: "wx" });
  console.log(
    "Validated SQL written without executing it. Review and apply with authorized database tooling. No frontend secret or editor privilege is required.",
  );
} catch (e) {
  console.error(e instanceof Error ? e.message : "Invalid editorial input");
  process.exitCode = 1;
}
