import { test } from "node:test";
import assert from "node:assert/strict";
import { movementStudies, motionFrames } from "../src/lib/movement-studies";
test("motion examples provide eight finite original schematic frames and safe action constraints", () => {
  for (const frames of Object.values(motionFrames)) {
    assert.equal(frames.length, 8);
    assert.ok(
      frames.every(
        (f) => Number.isFinite(f.x) && Number.isFinite(f.y) && f.label,
      ),
    );
  }
  assert.ok(motionFrames.Run.some((f) => f.label === "Flight"));
  assert.ok(motionFrames.Walk.every((f) => !f.label.includes("Flight")));
  assert.equal(movementStudies.length, 4);
  assert.match(
    movementStudies.find((s) => s.id === "cartoon-action")!.teach,
    /Do not rehearse strikes/,
  );
  assert.match(
    movementStudies.find((s) => s.id === "movement-cycles")!.teach,
    /never a learner falling/,
  );
});
