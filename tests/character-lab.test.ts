import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { characterCases } from "../src/lib/character-cases";
import { validateWorkedCases } from "../src/lib/worked-cases";
const root = "public/examples/character-lab/";
test("twenty actual unique original variants have viewpoint-aware technical review, not invented human approval", () => {
  const ledger = JSON.parse(
    readFileSync(root + "identity-review.json", "utf8"),
  );
  assert.equal(ledger.variants.length, 20);
  const hashes = new Set();
  const combinations = new Set();
  for (const v of ledger.variants) {
    assert.equal(v.decision, "technical-pass");
    assert.match(v.review, /not independent human/);
    assert.ok(Object.values(v.checks).every((x) => x !== false));
    assert.equal(v.checks.headTorsoRatio, 35 / 78);
    const bytes = readFileSync(root + v.file);
    assert.equal(bytes.readUInt32BE(16), 640);
    assert.equal(bytes.readUInt32BE(20), 480);
    hashes.add(createHash("sha256").update(bytes).digest("hex"));
    combinations.add(v.view + "/" + v.emotion);
  }
  assert.equal(hashes.size, 20);
  assert.equal(combinations.size, 20);
  assert.match(ledger.approvalScope, /Technical/);
});
test("fourteen actual movement series, five emotions and six-shot36second short have per-frame poses and encoded media", () => {
  const actions = [
    "stand",
    "sit",
    "turn",
    "reach",
    "pickup",
    "walk",
    "run",
    "jump",
    "fall",
    "land",
    "climb",
    "crawl",
    "dance",
    "idle",
  ];
  for (const action of actions) {
    const meta = JSON.parse(readFileSync(root + action + ".json", "utf8"));
    assert.equal(meta.frames, 36);
    assert.equal(meta.fps, 12);
    assert.equal(meta.poses.length, 36);
    for (const p of meta.poses) {
      assert.equal(p.arms.length, 4);
      assert.equal(p.legs.length, 4);
      assert.ok(p.arms.flat().every(Number.isFinite));
    }
    assert.match(
      readFileSync(root + action + ".mp4")
        .subarray(4, 12)
        .toString(),
      /ftyp/,
    );
    assert.match(
      readFileSync(root + action + ".gif")
        .subarray(0, 6)
        .toString(),
      /^GIF8[79]a$/,
    );
  }
  const emotion = JSON.parse(readFileSync(root + "five-emotions.json", "utf8"));
  assert.equal(emotion.frames, 180);
  const emotionalStates = new Set(emotion.poses.map((p: any) => p.emotion));
  assert.equal(emotionalStates.size, 6);
  for (const state of ["happy", "sad", "anger", "fear", "surprise"])
    assert.ok(emotionalStates.has(state));
  const comedy = JSON.parse(
    readFileSync(root + "hat-comedy-silent.json", "utf8"),
  );
  assert.equal(comedy.frames, 432);
  assert.equal(comedy.duration, 36);
  assert.equal(new Set(comedy.poses.map((p: any) => p.shot)).size, 6);
  assert.ok(existsSync(root + "hat-original-mix.wav"));
  assert.ok(existsSync(root + "walk-frames.zip"));
});
test("controlled real image and temporal repairs have observed changes and strict relative media references", () => {
  const repairs = JSON.parse(readFileSync(root + "repair-review.json", "utf8"));
  assert.equal(repairs.length, 8);
  for (const r of repairs) {
    assert.ok(r.changedPixelsInArt > 20);
    assert.match(r.scope, /not a live/);
    assert.ok(r.correction.length > 30);
    assert.notDeepEqual(
      readFileSync(root + `repair-${r.id}-before.png`),
      readFileSync(root + `repair-${r.id}-after.png`),
    );
  }
  const temporal = JSON.parse(
    readFileSync(root + "temporal-repair.json", "utf8"),
  );
  assert.deepEqual(
    temporal.poses.filter((p: any) => p.defect).map((p: any) => p.frame),
    [18],
  );
  for (const c of characterCases) {
    for (const lesson of c.lessonIds) validateWorkedCases([c], lesson);
    for (const m of c.media ?? [])
      assert.ok(existsSync("public" + m.src), m.src);
  }
  const c = characterCases[0];
  for (const src of [
    "https://evil.invalid/test.png",
    "/examples/../../escape.png",
    "javascript:alert(1)",
  ])
    assert.throws(() =>
      validateWorkedCases(
        [
          {
            ...c,
            media: [{ src, kind: "image", title: "unsafe", caption: "unsafe" }],
          },
        ],
        "day-7",
      ),
    );
});
test("all original lab media match their published file digests", () => {
  const m = JSON.parse(readFileSync(root + "manifest.json", "utf8"));
  assert.ok(Object.keys(m.files).length >= 110);
  for (const [name, meta] of Object.entries(m.files) as [
    string,
    { bytes: number; sha256: string },
  ][]) {
    const bytes = readFileSync(root + name);
    assert.equal(bytes.length, meta.bytes, name);
    assert.equal(
      createHash("sha256").update(bytes).digest("hex"),
      meta.sha256,
      name,
    );
  }
});
test("actual ten-role pack and authored visual review bind original inspected files without inventing human approval", () => {
  const pack = JSON.parse(
    readFileSync("public/examples/asset-pack/manifest.json", "utf8"),
  );
  assert.equal(pack.length, 10);
  assert.equal(new Set(pack.map((a: any) => a.role)).size, 10);
  for (const a of pack) {
    assert.ok(existsSync("public" + a.source));
    assert.equal(
      createHash("sha256")
        .update(readFileSync("public" + a.source))
        .digest("hex"),
      a.sha256,
    );
  }
  const review = JSON.parse(
    readFileSync(root + "identity-review.json", "utf8"),
  ).authoredVisualReview;
  assert.equal(review.variants.length, 20);
  assert.match(review.reviewer, /not a human/);
  for (const v of review.variants) {
    assert.equal(v.decision, "approved-for-course-identity-example");
    assert.equal(
      createHash("sha256")
        .update(readFileSync(root + v.file))
        .digest("hex"),
      v.sha256,
    );
    assert.ok(v.observed.length > 80);
  }
});
