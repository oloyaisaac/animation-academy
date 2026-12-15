import { test } from "node:test";
import assert from "node:assert/strict";
import {
  emptyDeliveryReview,
  validateDeliveryReview,
} from "../src/lib/delivery-review";
test("delivery review validates measured properties without converting declarations to approval", () => {
  const r = emptyDeliveryReview();
  assert.throws(() => validateDeliveryReview(r));
  r.files.forEach((f) => {
    f.reference = `${f.orientation}_v1.mp4`;
    f.seconds = 40;
  });
  assert.equal(validateDeliveryReview(r).length, 4);
  r.captions = r.playback = r.rights = true;
  r.sourceManifest = "Native edit and original source IDs archived";
  assert.deepEqual(validateDeliveryReview(r), []);
  r.files[1].width = 2000;
  assert.throws(() => validateDeliveryReview(r));
  r.files[1].width = 1080;
  r.files[0].fps = NaN;
  assert.throws(() => validateDeliveryReview(r));
  r.files[0].fps = 23.976;
  r.files[0].seconds = 90;
  assert.ok(validateDeliveryReview(r)[0].includes("outside"));
});
