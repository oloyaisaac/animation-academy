import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { workedCases, validateWorkedCases } from "../src/lib/worked-cases";
import { validateCatalog } from "../src/lib/curriculum/catalog";
test("complete original pilot has twelve scenes, a caused ending, three distinct concepts and differentiated transfer work", () => {
  const pilot = workedCases[0];
  validateWorkedCases([pilot], "day-6");
  const script = pilot.artifacts.find((a) =>
    a.title.startsWith("Pilot screenplay"),
  )!.body;
  assert.equal((script.match(/^\d+\. (INT|EXT)\./gm) ?? []).length, 12);
  assert.ok(script.endsWith("END OF PILOT."));
  assert.ok(script.includes("Will you take the other side?"));
  assert.ok(script.includes("FADE OUT."));
  assert.ok(pilot.artifacts[0].body.includes("THE CLOUD CUPBOARD"));
  assert.ok(pilot.artifacts[0].body.includes("THE BORROWED ECHO"));
  assert.notEqual(pilot.adult, pilot.young);
  assert.ok(pilot.transfer.includes("two linked scenes"));
  assert.throws(() =>
    validateWorkedCases(
      [{ ...pilot, artifacts: [{ title: "Only heading", body: "TBD" }] }],
      "day-6",
    ),
  );
});
test("worked-case v3 publication preserves v2 teaching, identity, order, prerequisites and all fifty study assessments", () => {
  const v2 = JSON.parse(readFileSync("content/curriculum-v2.json", "utf8"));
  const v3 = JSON.parse(readFileSync("content/curriculum-v3.json", "utf8"));
  validateCatalog(v3);
  assert.deepEqual(v3.order, v2.order);
  assert.deepEqual(v3.prerequisites, v2.prerequisites);
  assert.deepEqual(v3.stages, v2.stages);
  let changed = 0;
  for (const lesson of v3.lessons) {
    const old = v2.lessons.find((l: any) => l.id === lesson.id);
    if (lesson.supplements?.workedCases) {
      const stripped = structuredClone(lesson);
      delete stripped.supplements!.workedCases;
      assert.deepEqual(stripped, old);
      assert.equal(v3.versions[lesson.id], 3);
      changed++;
    } else assert.deepEqual(lesson, old);
  }
  assert.equal(changed, 15);
});
test("three original reusable environments include separate depth layers, editable sources and valid file digests", () => {
  const root = "public/examples/series/";
  const m = JSON.parse(readFileSync(root + "manifest.json", "utf8"));
  assert.deepEqual(m.layerOrder, ["background", "midground", "foreground"]);
  for (const [name, meta] of Object.entries(m.files) as [
    string,
    { sha256: string; bytes: number },
  ][]) {
    const bytes = readFileSync(root + name);
    assert.equal(bytes.length, meta.bytes);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), meta.sha256);
  }
  for (const location of ["workshop", "dock", "beacon"]) {
    assert.equal(
      readFileSync(root + location + "-layers.ora")
        .subarray(0, 2)
        .toString(),
      "PK",
    );
    for (const layer of m.layerOrder)
      assert.ok(m.files[location + "-" + layer + ".png"]);
  }
});
