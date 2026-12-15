import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDialogueCues, mouthShapes } from "../src/lib/dialogue-cues";
test("dialogue timing uses actual time base and rejects ambiguous or malformed cue rows", () => {
  const cues = parseDialogueCues(
    "6 | Tavi | Closed M/B/P | verify closure\n12 | Oto | Rest | listen",
    12,
  );
  assert.equal(cues[0].seconds, 0.5);
  assert.equal(cues[1].seconds, 1);
  assert.equal(mouthShapes.length, 6);
  for (const text of [
    "",
    "6|Tavi|Unknown|test",
    "-1|Tavi|Rest|test",
    "1.5|Tavi|Rest|test",
    "6|Tavi|Rest|test\n5|Tavi|Rest|test",
    "6|Tavi|Rest|test\n6|tavi|Rest|again",
    "6|Tavi|Rest|test|extra",
  ])
    assert.throws(() => parseDialogueCues(text, 12));
  for (const fps of [0, 121, NaN, Infinity])
    assert.throws(() => parseDialogueCues("6|Tavi|Rest|test", fps));
});
