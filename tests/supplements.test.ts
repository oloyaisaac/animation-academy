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

test("native project and spoken lip-sync artifacts disclose tested scope and carry timed dialogue", () => {
  const root = "public/examples/";
  assert.equal(
    readFileSync(root + "first-light-bounce.blend")
      .subarray(0, 7)
      .toString(),
    "BLENDER",
  );
  assert.equal(
    readFileSync(root + "first-light-keys.kra")
      .subarray(0, 2)
      .toString(),
    "PK",
  );
  const blender = JSON.parse(
    readFileSync(root + "blender-acceptance.json", "utf8"),
  );
  assert.equal(blender.nativeReopen, true);
  assert.equal(blender.animatedChannels, 6);
  const krita = JSON.parse(
    readFileSync(root + "krita-acceptance.json", "utf8"),
  );
  assert.equal(krita.nativeContainer, true);
  assert.equal(krita.rawTileRoundTrip, true);
  assert.equal(krita.desktopKritaReopen, false);
  const ci = JSON.parse(
    readFileSync(root + "krita-ci-acceptance.json", "utf8"),
  );
  assert.equal(ci.nativeReadSaveReopen, true);
  assert.equal(
    ci.inputSHA256,
    createHash("sha256")
      .update(readFileSync(root + "first-light-keys.kra"))
      .digest("hex"),
  );
  assert.deepEqual(ci.animationKeys, [0, 6, 12]);
  const dialogue = JSON.parse(
    readFileSync(root + "dialogue-cues.json", "utf8"),
  );
  assert.equal(dialogue.utterances.length, 2);
  assert.equal(dialogue.fps, 24);
  assert.ok(dialogue.seconds > 8 && dialogue.seconds < 10);
  assert.ok(dialogue.cues.length > 40);
  const allowed = new Set(["REST", "MBP", "FV", "ROUND", "WIDE", "OPEN"]);
  let prev = -1;
  for (const cue of dialogue.cues) {
    assert.ok(cue.seconds >= prev && cue.seconds <= dialogue.seconds);
    assert.ok(allowed.has(cue.shape));
    prev = cue.seconds;
  }
  assert.ok(dialogue.cues.some((c: any) => c.shape === "MBP"));
  assert.ok(dialogue.cues.some((c: any) => c.shape === "FV"));
  assert.ok(
    readFileSync(root + "spoken-dialogue.vtt", "utf8").includes(
      "Mira: Pip, move",
    ),
  );
});
