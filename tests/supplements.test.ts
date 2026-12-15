import { createHash } from "node:crypto";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validateCatalog } from "../src/lib/curriculum/catalog";
import { buildGlossary } from "../src/lib/glossary";
test("published bundle contains every study, linked real glossary terms and evidence rubrics", () => {
  const c = JSON.parse(readFileSync("content/curriculum-v2.json", "utf8"));
  validateCatalog(c);
  const terms = new Set(buildGlossary(c.lessons).map((t) => t.term));
  const studies = c.lessons.flatMap((l: any) => l.supplements?.studies ?? []);
  assert.equal(studies.length, 50);
  for (const s of studies) {
    assert.equal(s.assessment.anchors.length, 3);
    assert.ok(s.assessment.transfer && s.assessment.guidance);
    for (const term of s.glossaryTerms) assert.ok(terms.has(term), term);
  }
  const invalid = structuredClone(c);
  invalid.lessons.find(
    (l: any) => l.supplements,
  )!.supplements!.studies[0].lessonId = "wrong";
  assert.throws(() => validateCatalog(invalid));
});
test("worked files have reproducible digests and actual media headers", () => {
  const manifest = JSON.parse(
    readFileSync("public/examples/manifest.json", "utf8"),
  );
  assert.equal(manifest.seconds, 36);
  for (const name of Object.keys(manifest.files)) {
    assert.equal(
      createHash("sha256")
        .update(readFileSync("public/examples/" + name))
        .digest("hex"),
      manifest.files[name].sha256,
    );
    assert.equal(
      readFileSync("public/examples/" + name).length,
      manifest.files[name].bytes,
    );
  }
  assert.equal(
    readFileSync("public/examples/foley-clean.wav").subarray(0, 4).toString(),
    "RIFF",
  );
  assert.equal(
    readFileSync("public/examples/courier-layered.ora")
      .subarray(0, 2)
      .toString(),
    "PK",
  );
});
