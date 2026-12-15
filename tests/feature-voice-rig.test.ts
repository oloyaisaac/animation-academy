import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { featureCase } from "../src/lib/feature-case";
import { voiceRigCases } from "../src/lib/voice-rig-cases";
import { validateWorkedCases } from "../src/lib/worked-cases";
test("feature development package has complete causal treatment/32scene outline and explicit unproduced milestones", () => {
  validateWorkedCases([featureCase], "day-21");
  const text = featureCase.artifacts.map((a) => a.body).join("\n");
  for (let n = 1; n <= 8; n++) assert.ok(text.includes("SEQUENCE" + n));
  for (let n = 1; n <= 32; n++)
    assert.ok(text.includes("S" + String(n).padStart(2, "0")));
  assert.ok(
    text.includes(
      "Full scene dialogue/action pages outside the representative sequence are NOT written",
    ),
  );
  assert.ok(text.includes("decisionREVISE"));
  assert.ok(text.includes("statusHOLD"));
  assert.ok(text.includes("9672..30720"));
  assert.equal(7440 * 1.3, 9672);
  assert.equal(19200 * 1.6, 30720);
  assert.ok(text.includes("No final Neri design"));
  assert.match(text, /not final footage/);
  for (const m of featureCase.media ?? [])
    assert.ok(existsSync("public" + m.src));
});
test("three voice profiles reference actual distinct original WAV samples and transcripts with exact hashes", () => {
  const root = "public/examples/voice-profiles/";
  const profiles = JSON.parse(readFileSync(root + "profiles.json", "utf8"));
  assert.equal(profiles.length, 3);
  assert.equal(new Set(profiles.map((p: any) => p.settings.pitch)).size, 3);
  for (const p of profiles) {
    const bytes = readFileSync(root + p.file);
    assert.equal(bytes.subarray(0, 4).toString(), "RIFF");
    assert.equal(createHash("sha256").update(bytes).digest("hex"), p.sha256);
    assert.ok(p.duration > 2);
    assert.ok(p.text.length > 40);
    assert.match(p.method, /non-cloned/);
    assert.match(p.limitations, /Robot/);
  }
});
test("native rig acceptance binds actual saved Blender file, two bones, evaluated deformation and rest/bent renders", () => {
  const root = "public/examples/rig-lab/";
  const report = JSON.parse(readFileSync(root + "acceptance.json", "utf8"));
  const bytes = readFileSync(root + "lamp-two-bone.blend");
  assert.equal(bytes.subarray(0, 7).toString(), "BLENDER");
  assert.equal(
    createHash("sha256").update(bytes).digest("hex"),
    report.blendSHA256,
  );
  assert.equal(report.bones, 2);
  assert.equal(report.poseChannels, 3);
  assert.ok(report.nativeSave && report.nativeReopen);
  assert.ok(report.vertexDisplacement > 0.5);
  assert.notDeepEqual(
    readFileSync(root + "rig-rest.png"),
    readFileSync(root + "rig-pose.png"),
  );
  for (const c of voiceRigCases) {
    validateWorkedCases([c], c.lessonIds[0]);
    for (const m of c.media ?? []) assert.ok(existsSync("public" + m.src));
  }
});
