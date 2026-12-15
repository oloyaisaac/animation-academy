import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
test("authoritative thirty-task reconciliation preserves historical stories and refuses to close unfinished film artifacts", () => {
  const prd = JSON.parse(readFileSync("prd.json", "utf8"));
  const tasks = prd.stories.filter((s: any) => s.id.startsWith("PLAN30-"));
  assert.equal(tasks.length, 30);
  assert.ok(prd.stories.length > 30);
  assert.equal(tasks.filter((s: any) => s.status === "complete").length, 26);
  assert.deepEqual(
    tasks
      .filter((s: any) => s.status !== "complete")
      .map((s: any) => s.task_number),
    [23, 27, 28, 30],
  );
  const audit = readFileSync("docs/PLAN30_CURRENT_ACCEPTANCE.md", "utf8");
  for (const t of tasks) {
    assert.ok(
      audit.includes("|" + String(t.task_number).padStart(2, "0") + " "),
    );
    assert.ok(t.acceptance_criteria.length >= 2);
    assert.ok(t.evidence.length > 0);
  }
  assert.match(audit, /NOT a polished30–60second episode/);
  assert.match(audit, /NOT feature footage/);
  assert.match(audit, /AI-assisted authoredQA/);
});
