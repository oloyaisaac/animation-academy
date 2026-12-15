import { test } from "node:test";
import assert from "node:assert/strict";
import {
  emptyVariants,
  validateVariantLedger,
  imageStudies,
} from "../src/lib/image-studies";
test("twenty variant ledger requires real-reference declarations and all identity review checks", () => {
  const rows = emptyVariants();
  assert.equal(rows.length, 20);
  assert.equal(new Set(rows.map((r) => r.angle + "/" + r.action)).size, 20);
  assert.equal(validateVariantLedger("Tavi v1", rows), 0);
  rows[0].decision = "Approve";
  assert.throws(() => validateVariantLedger("Tavi v1", rows));
  Object.assign(rows[0], {
    asset: "Studio upload Tavi-front-stand-v1.png",
    identity: true,
    proportions: true,
    clothes: true,
    face: true,
    reason: "Compared bag attachment and head ratio with master v1.",
  });
  assert.equal(validateVariantLedger("Tavi v1", rows), 1);
  assert.throws(() => validateVariantLedger("", rows));
  assert.throws(() => validateVariantLedger("Tavi v1", rows.slice(1)));
  rows[1].id = rows[0].id;
  assert.throws(() => validateVariantLedger("Tavi v1", rows));
});
test("image course explicitly differentiates generation modes, repairs and safe alternatives", () => {
  assert.equal(imageStudies.length, 6);
  for (const task of [12, 13, 14])
    assert.equal(imageStudies.filter((s) => s.task === task).length, 2);
  assert.match(imageStudies[0].teach, /age eligibility/);
  assert.match(
    imageStudies.find((s) => s.id === "identity-master")!.teach,
    /do not lock identity/,
  );
  assert.match(
    imageStudies.find((s) => s.id === "temporal-diagnosis")!.teach,
    /timestamps/,
  );
});
