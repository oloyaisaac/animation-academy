import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import test from "node:test";
import { lessons, stages } from "../src/lib/curriculum";

const pack = (stage: number) => `public/packs/stage-${stage}.html`;

test("every stage has a printable pack covering its days", () => {
  assert.ok(existsSync("public/packs/index.html"), "run `npm run packs:build`");
  const index = readFileSync("public/packs/index.html", "utf8");
  assert.match(index, /<!doctype html>/i);
  assert.ok(!/<script/i.test(index), "packs must not carry scripts");
  for (const stage of stages) {
    const file = pack(stage.id);
    assert.ok(existsSync(file), file);
    const html = readFileSync(file, "utf8");
    assert.match(html, /<!doctype html>/i);
    assert.ok(!/<script/i.test(html), `script in ${file}`);
    assert.ok(!/undefined/.test(html), `undefined in ${file}`);
    assert.ok(!/\[object Object\]/.test(html), `object leak in ${file}`);
    assert.ok(
      html.includes("@media print"),
      `${file} has no print stylesheet`,
    );
    assert.ok(
      html.includes("printable study pack"),
      `${file} lacks the pack header`,
    );
    assert.ok(index.includes(`./stage-${stage.id}.html`));
    for (const lesson of lessons.filter((l) => l.stage === stage.id)) {
      const title = lesson.title
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
      assert.ok(html.includes(title), `${file} is missing ${lesson.title}`);
      assert.ok(html.includes(`Day ${lesson.day} · stage ${lesson.stage}`));
    }
  }
});

test("packs withhold gated model answers and embeds", () => {
  for (const stage of stages) {
    const html = readFileSync(pack(stage.id), "utf8");
    assert.ok(
      !/youtube(-nocookie)?\.com\/embed/.test(html),
      `stage ${stage.id} embeds a video`,
    );
    assert.ok(
      !/Model approach|Gated answer|Reveal the model/i.test(html),
      `stage ${stage.id} may leak a gated answer`,
    );
    assert.ok(
      html.includes("Model answers, gated scenario feedback, embedded video"),
      `stage ${stage.id} lacks the honesty note`,
    );
  }
  // Scenario prompts print, their models must not: a prompt-only lesson keeps
  // the question but never its answer text.
  const stage1 = readFileSync(pack(1), "utf8");
  assert.ok(stage1.includes("the model is not printed"));
});

test("packs carry references, books, figures and offline notes", () => {
  const stage6 = readFileSync(pack(6), "utf8");
  assert.ok(stage6.includes("Optional further reading"));
  assert.ok(stage6.includes("checked 2026-"), "references lose their date");
  assert.ok(stage6.includes("Craft-first route"));
  const withFigure = readFileSync(pack(1), "utf8");
  assert.ok(/<figure/.test(withFigure), "no rendered figure in stage 1");
  assert.ok(/<svg[^>]*viewBox="0 0 360 200"/.test(withFigure));
  const all = stages
    .map((stage) => readFileSync(pack(stage.id), "utf8"))
    .join("\n");
  assert.ok(all.includes("Books to read further (citations, not downloads)"));
  assert.ok(all.includes("not a playback or full-watch test"));
  assert.ok(all.includes("practice evidence only"));
});
