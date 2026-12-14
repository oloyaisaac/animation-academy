import { test } from "node:test";
import assert from "node:assert/strict";
import {
  reviewImport,
  mergeProgress,
  collectFileIds,
  validateState,
  hasLocalWork,
  type AcademyState,
} from "../src/lib/cloud/model";
import { CloudSync, type SaveRequest } from "../src/lib/cloud/sync";
import { validateFile } from "../src/lib/storage";
const progress = () => ({
  completed: [],
  minutes: 0,
  answers: {},
  reflections: {},
  dates: [],
});
const state = (): AcademyState => ({
  records: [],
  profiles: { adult: progress(), young: progress() },
  learner: "adult",
  theme: "dark",
});
const record = {
  id: "a",
  kind: "characters",
  title: "Original",
  project: "",
  episode: "",
  character: "",
  status: "Draft",
  created: "now",
  updated: "now",
  version: 2,
  history: [{ version: 1, data: { title: "Original draft" }, saved: "now" }],
};
test("local import adds records without mutating source, detects duplicate and conflicting IDs", () => {
  const local = state(),
    cloud = state();
  local.records = [record];
  const original = JSON.stringify(local);
  assert.equal(reviewImport(local, cloud).additions.length, 1);
  cloud.records = [structuredClone(record)];
  assert.equal(reviewImport(local, cloud).duplicates.length, 1);
  cloud.records[0].title = "Cloud edit";
  assert.deepEqual(reviewImport(local, cloud).conflicts, ["Original"]);
  assert.equal(JSON.stringify(local), original);
});
test("learner migration refuses ambiguous cloud overwrite and preserves original history", () => {
  const p = progress();
  const local = { ...p, completed: ["lesson1"], minutes: 5 };
  assert.deepEqual(mergeProgress(local, p), local);
  assert.throws(() => mergeProgress(local, { ...p, minutes: 3 }), /conflicts/);
  assert.deepEqual(mergeProgress(local, local), local);
  assert.throws(
    () => validateState({ ...state(), records: [record, record] }),
    /Duplicate/,
  );
});
test("media enumeration includes historical and current files exactly once", () => {
  const f = { id: "file1", name: "original.png", size: 5, type: "image/png" };
  assert.deepEqual(
    collectFileIds({
      file: f,
      history: [
        { data: { file: f } },
        { data: { file: { ...f, id: "file2" } } },
      ],
    }),
    ["file1", "file2"],
  );
});
test("file validation rejects unsupported types and oversize files", () => {
  assert.throws(() => validateFile({ size: 1, type: "text/html" }));
  assert.throws(() =>
    validateFile({ size: 41 * 1024 * 1024, type: "video/mp4" }),
  );
  assert.doesNotThrow(() => validateFile({ size: 20, type: "image/png" }));
});
const tick = () => new Promise((r) => setTimeout(r, 0));
test("uncertain network failure retries identical operation then saves newer edits once", async () => {
  let fail = true;
  const sent: SaveRequest<{ value: number }>[] = [];
  const sync = new CloudSync<{ value: number }>(
    0,
    async (request) => {
      sent.push(structuredClone(request));
      if (fail) throw new Error("Network unavailable");
      return request.revision + 1;
    },
    () => {},
  );
  sync.enqueue({ value: 1 });
  await tick();
  assert.equal(sync.status, "failed");
  sync.enqueue({ value: 2 });
  fail = false;
  await sync.retry();
  assert.deepEqual(sent[0], sent[1]);
  assert.equal(sent[2].state.value, 2);
  assert.notEqual(sent[2].operation, sent[1].operation);
  assert.equal(sync.revision, 2);
  assert.equal(sync.status, "saved");
});
test("conflict never silently overwrites other-device changes", async () => {
  let calls = 0;
  const sync = new CloudSync(
    1,
    async () => {
      calls++;
      throw new Error("CONFLICT: reload cloud");
    },
    () => {},
  );
  sync.enqueue(state());
  await tick();
  await sync.retry();
  assert.equal(calls, 1);
  assert.equal(sync.status, "conflict");
  sync.dispose();
  sync.enqueue(state());
  await tick();
  assert.equal(calls, 1);
});

test("notes-only or reflection-only local progress is offered for migration", () => {
  const s = state();
  assert.equal(hasLocalWork(s), false);
  s.profiles.young.reflections = { lesson1: "Original reflection" };
  assert.equal(hasLocalWork(s), true);
  s.profiles.young = progress();
  s.profiles.adult.notes = { lesson2: "Original note" };
  assert.equal(hasLocalWork(s), true);
});
test("reimport identifies cloud file-location metadata as the same stable record", () => {
  const a = state(),
    b = state();
  const file = {
    id: "file1",
    name: "Original.png",
    type: "image/png",
    size: 3,
  };
  a.records = [{ ...record, file }];
  b.records = [{ ...record, file: { ...file, cloudPath: "owner/file1" } }];
  assert.equal(reviewImport(a, b).duplicates.length, 1);
});
