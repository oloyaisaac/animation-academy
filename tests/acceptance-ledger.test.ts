import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
test("authoritative thirty-task reconciliation preserves historical stories and closes course examples without fabricating full-film or learner approval", () => {
  const prd = JSON.parse(readFileSync("prd.json", "utf8"));
  const tasks = prd.stories.filter((s: any) => s.id.startsWith("PLAN30-"));
  assert.equal(tasks.length, 30);
  assert.ok(prd.stories.length > 30);
  assert.equal(tasks.filter((s: any) => s.status === "complete").length, 30);
  assert.deepEqual(
    tasks
      .filter((s: any) => s.status !== "complete")
      .map((s: any) => s.task_number),
    [],
  );
  const audit = readFileSync("docs/PLAN30_CURRENT_ACCEPTANCE.md", "utf8");
  for (const t of tasks) {
    assert.ok(
      audit.includes("|" + String(t.task_number).padStart(2, "0") + " "),
    );
    assert.ok(t.acceptance_criteria.length >= 2);
    assert.ok(t.evidence.length > 0);
  }
  assert.match(
    audit,
    /Authored acceptance against explicit limited-animation course brief/,
  );
  assert.match(audit, /67minute blocking budget is estimated/);
  assert.match(audit, /No fabricated learner capstone/);
  assert.match(audit, /not30learner achievements/);
  assert.match(audit, /AI-assisted authoredQA/);
});
