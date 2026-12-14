import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  resolveTheme,
  readThemePreference,
  themeBootstrap,
} from "../src/lib/theme";

test("theme defaults dark and accepts only explicit light preference", () => {
  assert.equal(DEFAULT_THEME, "dark");
  for (const value of [
    undefined,
    null,
    "",
    "lightish",
    "system",
    "DARK",
    {},
    true,
  ])
    assert.equal(resolveTheme(value), "dark");
  assert.equal(resolveTheme("light"), "light");
  assert.equal(resolveTheme("dark"), "dark");
});
test("theme reads handle unavailable, corrupt and explicit stored preferences", () => {
  assert.equal(
    readThemePreference({
      getItem: () => {
        throw new Error("blocked");
      },
    }),
    "dark",
  );
  assert.equal(readThemePreference({ getItem: () => "{broken" }), "dark");
  assert.equal(
    readThemePreference({
      getItem: (key) => (key === THEME_STORAGE_KEY ? "light" : null),
    }),
    "light",
  );
});
test("pre-paint bootstrap agrees with preference resolver and fails safely", () => {
  for (const pref of [null, "dark", "light", "invalid"]) {
    const doc = { documentElement: { dataset: { theme: "dark" } } };
    runInNewContext(themeBootstrap, {
      document: doc,
      localStorage: { getItem: () => pref },
    });
    assert.equal(doc.documentElement.dataset.theme, resolveTheme(pref));
  }
  const doc = { documentElement: { dataset: { theme: "dark" } } };
  runInNewContext(themeBootstrap, {
    document: doc,
    get localStorage() {
      throw new Error("denied");
    },
  });
  assert.equal(doc.documentElement.dataset.theme, "dark");
});

function luminance(hex: string) {
  const c = hex
    .match(/[\da-f]{2}/gi)!
    .map((x) => parseInt(x, 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function contrast(a: string, b: string) {
  const x = luminance(a),
    y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
test("both palettes meet WCAG AA text contrast and non-text focus/input contrast", () => {
  const css = readFileSync("src/app/theme.css", "utf8");
  for (const name of ["dark", "light"]) {
    const section = css.split(`[data-theme="${name}"] {`)[1].split("}")[0];
    const vars = Object.fromEntries(
      [...section.matchAll(/--([\w-]+):\s*(#[\da-f]{6});/g)].map((m) => [
        m[1],
        m[2],
      ]),
    );
    for (const fg of ["text", "text-secondary", "text-muted"])
      for (const bg of [
        "bg",
        "bg-secondary",
        "surface",
        "surface-elevated",
        "input-bg",
      ])
        assert.ok(
          contrast(vars[fg], vars[bg]) >= 4.5,
          `${name}: ${fg}/${bg} = ${contrast(vars[fg], vars[bg])}`,
        );
    for (const [fg, bg] of [
      ["accent", "accent-soft"],
      ["accent-text", "accent"],
      ["success", "success-bg"],
      ["warning", "warning-bg"],
      ["error", "error-bg"],
    ])
      assert.ok(contrast(vars[fg], vars[bg]) >= 4.5, `${name}: ${fg}/${bg}`);
    for (const [fg, bg] of [
      ["focus", "surface"],
      ["input-border", "input-bg"],
    ])
      assert.ok(contrast(vars[fg], vars[bg]) >= 3, `${name}: ${fg}/${bg}`);
  }
});
test("component stylesheet contains no literal colour palette or partial dark overrides", () => {
  const css = readFileSync("src/app/globals.css", "utf8");
  assert.doesNotMatch(css, /#(?:[a-f\d]{3,8})\b/i);
  assert.doesNotMatch(
    css,
    /(?:background|color|border[^:]*):[^;]*(?:\bwhite\b|\bblack\b)/i,
  );
  assert.doesNotMatch(css, /\[data-theme=/);
});
