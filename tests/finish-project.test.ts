import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { finishProjectDrafts } from "../src/lib/finish-project";

test("worked finish imports linked isolated ordinary Studio drafts idempotently without approval or progress", () => {
  const rows = finishProjectDrafts("adult", []);
  assert.equal(rows.length, 9);
  assert.ok(
    rows.every(
      (r) =>
        r.owner === "adult" &&
        r.status === "Draft" &&
        r.version === 1 &&
        !r.qualityChecks,
    ),
  );
  const project = rows.find((r) => r.kind === "projects")!;
  const episode = rows.find((r) => r.kind === "episodes")!;
  assert.equal(episode.project, project.id);
  assert.equal(rows.filter((r) => r.kind === "scenes").length, 4);
  for (const r of rows.filter((r) => ["scenes", "assembly"].includes(r.kind))) {
    assert.equal(r.project, project.id);
    assert.equal(r.episode, episode.id);
  }
  const before = JSON.stringify(rows);
  assert.deepEqual(finishProjectDrafts("adult", rows), []);
  const young = finishProjectDrafts("young", rows);
  assert.equal(young.length, 9);
  assert.ok(young.every((r) => r.owner === "young"));
  assert.equal(JSON.stringify(rows), before);
});

test("actual finish inventory hashes, timeline frames, repair evidence and native limitation match supplied files", () => {
  const root = "public/examples/finish/";
  const manifest = JSON.parse(readFileSync(root + "manifest.json", "utf8"));
  assert.ok(manifest.files.length > 65);
  for (const f of manifest.files) {
    assert.ok(!f.file.includes(".."));
    const bytes = readFileSync(root + f.file);
    assert.equal(bytes.length, f.bytes);
    assert.equal(
      createHash("sha256").update(bytes).digest("hex"),
      f.sha256,
      f.file,
    );
  }
  for (const [name, seconds, shotCount] of [
    ["episode", 54, 8],
    ["feature-workprint", 84, 12],
  ] as const) {
    const data = JSON.parse(
      readFileSync(root + name + "-timeline.json", "utf8"),
    );
    assert.equal(data.seconds, seconds);
    assert.equal(data.timeline.length, shotCount);
    assert.equal(
      data.timeline.reduce((s: number, x: any) => s + x.frames, 0),
      seconds * 24,
    );
    for (const shot of data.timeline) assert.ok(existsSync(root + shot.file));
  }
  const native = JSON.parse(
    readFileSync(root + "native-editor-acceptance.json", "utf8"),
  );
  assert.equal(native.length, 2);
  for (const row of native) {
    assert.equal(row.nativeReopen, true);
    assert.equal(row.relativeSourcesResolved, true);
    assert.equal(row.audaspaceSupported, false);
    assert.equal(row.nativeSoundStrips, 0);
    assert.equal(row.externalSoundStems.length, 3);
  }
  const qa = JSON.parse(
    readFileSync(root + "technical-acceptance.json", "utf8"),
  );
  assert.equal(qa.checks.filter((c: any) => c.fullAVDecode).length, 3);
  assert.ok(qa.checks.some((c: any) => c.changedPixels > 1000));
  const review = readFileSync(root + "quality-review.md", "utf8");
  assert.match(review, /not a measured feature-length screenplay/);
  assert.match(
    review,
    /professional\/polished episode acceptance remains \*\*Needs revision/,
  );
});
