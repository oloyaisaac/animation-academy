import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { finishFinalCase } from "../src/lib/finish-final-case";
import { validateWorkedCases } from "../src/lib/worked-cases";
import { validateCatalog } from "../src/lib/curriculum/catalog";
const root = "public/examples/finish-v2/";
const json = (file: string) => JSON.parse(readFileSync(root + file, "utf8"));

test("final source hashes bind actual short/design/script/native restore and measured export evidence", () => {
  const manifest = json("manifest.json");
  assert.ok(manifest.files.length >= 70);
  for (const f of manifest.files) {
    assert.ok(!f.file.includes(".."));
    const b = readFileSync(root + f.file);
    assert.equal(b.length, f.bytes, f.file);
    assert.equal(
      createHash("sha256").update(b).digest("hex"),
      f.sha256,
      f.file,
    );
  }
  const timeline = json("episode-timeline.json");
  assert.equal(timeline.seconds, 54);
  assert.equal(timeline.drawingFPS, 24);
  assert.equal(timeline.timeline.length, 10);
  assert.equal(timeline.channels, 2);
  assert.equal(timeline.sampleRate, 48000);
  assert.equal(timeline.timeline.at(-2).id, "16D");
  assert.ok(timeline.audioStems.every((f: string) => f.endsWith(".flac")));
  const loud = json("loudness-export-measured.json");
  assert.ok(Number(loud.input_i) >= -17 && Number(loud.input_i) <= -15);
  assert.ok(Number(loud.input_tp) <= -1.5);
  const restore = json("restore-acceptance.json");
  assert.equal(restore.relativeMoviePathsResolved, 10);
  assert.ok(restore.maximumChannelDifference <= 3);
  assert.equal(
    restore.restoredNativeSHA256,
    createHash("sha256")
      .update(readFileSync(root + "episode-edit.blend"))
      .digest("hex"),
  );
  const qa = json("technical-acceptance.json");
  assert.equal(qa.checks.filter((x: any) => x.fullActualAVDecode).length, 4);
});

test("full revision contains original scene IDs and actual subplot replacements, with honest estimated versus generated-read timing", () => {
  const source = readFileSync(
    root + "the-shared-signal-revision-2.fountain",
    "utf8",
  );
  const index = json("screenplay-index.json");
  assert.equal(source.trim().split(/\s+/).length, 15241);
  assert.equal(
    (source.match(/^\d+[AB]?\. (?:INT\.|EXT\.)/gm) ?? []).length,
    64,
  );
  assert.equal(new Set(index.scenes.map((s: any) => s.id)).size, 64);
  for (let i = 1; i <= 32; i++)
    assert.ok(index.scenes.some((s: any) => s.id === String(i)));
  assert.match(source, /garden tray/i);
  assert.match(source, /THIS INCLUDES MY COPIES/);
  assert.ok(source.endsWith("THE END\n"));
  assert.equal(index.plannedMinutes, 67);
  assert.match(index.timingStatus, /not a measured screen runtime/);
  const read = json("synthetic-read-through.json");
  assert.equal(read.scenes.length, 64);
  assert.ok(
    Math.abs(
      read.seconds -
        read.scenes.reduce(
          (s: number, x: any) => s + x.samples / x.sampleRate,
          0,
        ),
    ) < 0.01,
  );
  assert.match(read.scope, /NOT screen runtime/);
  const pdf = readFileSync(root + "the-shared-signal-revision-2.pdf").toString(
    "latin1",
  );
  assert.ok(pdf.startsWith("%PDF"));
  assert.equal((pdf.match(/\/Type \/Page\b/g) ?? []).length, 48);
  const dev = readFileSync(root + "development-review.md", "utf8");
  assert.match(
    dev,
    /not independent approval or whole-feature production lock/,
  );
  assert.match(dev, /compressed adaptation of draft1/);
});

test("v4 appends final case only to actual existing lessons while v3/history/50studies stay immutable", () => {
  validateWorkedCases([finishFinalCase], "day-23");
  const old = JSON.parse(readFileSync("content/curriculum-v3.json", "utf8"));
  const next = JSON.parse(readFileSync("content/curriculum-v4.json", "utf8"));
  validateCatalog(next);
  assert.deepEqual(next.order, old.order);
  assert.deepEqual(next.stages, old.stages);
  assert.deepEqual(next.prerequisites, old.prerequisites);
  let changed = 0;
  for (const lesson of next.lessons) {
    const previous = old.lessons.find((x: any) => x.id === lesson.id);
    if (finishFinalCase.lessonIds.includes(lesson.id)) {
      const copy = structuredClone(lesson);
      assert.deepEqual(copy.supplements!.workedCases!.pop(), finishFinalCase);
      if (!copy.supplements!.workedCases!.length)
        delete copy.supplements!.workedCases;
      assert.deepEqual(copy, previous);
      assert.equal(next.versions[lesson.id], old.versions[lesson.id] + 1);
      changed++;
    } else assert.deepEqual(lesson, previous);
  }
  assert.equal(changed, 4);
  assert.equal(
    createHash("sha256")
      .update(readFileSync("content/curriculum-v3.json"))
      .digest("hex"),
    "062073e8b5dd36c2018e81cd403987e073f674c5d350ca20eabba335682bb49d",
  );
});
