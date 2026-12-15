import { test } from "node:test";
import assert from "node:assert/strict";
import {
  emptyCapstoneReview,
  validateCapstoneReview,
  capstoneGates,
} from "../src/lib/capstone-review";
import { saveRecord } from "../src/lib/studio";
test("short and feature review gates stay separate and require current owned evidence versions", () => {
  const rows = emptyCapstoneReview();
  assert.equal(capstoneGates.length, 11);
  assert.deepEqual(validateCapstoneReview(rows), { short: 0, feature: 0 });
  rows[0].decision = "Household reviewed";
  assert.throws(() => validateCapstoneReview(rows));
  const record = saveRecord(undefined, {
    kind: "workspace",
    title: "Original script",
    owner: "adult",
    status: "Submitted",
  });
  Object.assign(rows[0], {
    recordId: record.id,
    version: record.version,
    note: "Reviewed complete story and visible original action.",
  });
  assert.deepEqual(validateCapstoneReview(rows, [record], "adult"), {
    short: 1,
    feature: 0,
  });
  assert.throws(() => validateCapstoneReview(rows, [record], "young"));
  const revised = saveRecord(record, { ...record, title: "Revised script" });
  assert.throws(() => validateCapstoneReview(rows, [revised], "adult"));
  rows[0].version = revised.version;
  assert.equal(validateCapstoneReview(rows, [revised], "adult").short, 1);
  assert.throws(() => validateCapstoneReview(rows.slice(1)));
});
