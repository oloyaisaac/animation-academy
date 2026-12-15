import { test, expect, type Page } from "@playwright/test";
import { build } from "esbuild";
import { authoredCatalog } from "../../src/lib/curriculum/authored";
import type { Catalog } from "../../src/lib/curriculum/catalog";
let bundle: string;
test.beforeAll(async () => {
  const result = await build({
    entryPoints: ["tests/fixtures/database-reader.tsx"],
    bundle: true,
    write: false,
    format: "iife",
    platform: "browser",
    jsx: "automatic",
    define: { "process.env.NODE_ENV": '"production"' },
  });
  bundle = result.outputFiles[0].text;
});
const empty = () => ({
  completed: [],
  minutes: 0,
  answers: {},
  reflections: {},
  dates: [],
});
async function harness(
  page: Page,
  respond: (route: import("@playwright/test").Route) => Promise<void>,
) {
  const html = await (await page.request.get("/")).text();
  const css = [...html.matchAll(/href="([^" ]+\.css[^" ]*)"/g)].map(
    (m) => m[1],
  );
  await page.route("**/__curriculum_test_bundle.js", (r) =>
    r.fulfill({ contentType: "application/javascript", body: bundle }),
  );
  await page.route("**/__curriculum_test", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: `<!doctype html><html data-theme="dark"><head>${css.map((h) => `<link rel="stylesheet" href="${h}">`).join("")}</head><body><div id="root"></div><script src="/__curriculum_test_bundle.js"></script></body></html>`,
    }),
  );
  const saves: unknown[] = [];
  await page.route("**/api/cloud", async (r) => {
    if (r.request().method() === "POST") {
      const data = r.request().postDataJSON();
      saves.push(data);
      await r.fulfill({ json: { revision: data.revision + 1 } });
      return;
    }
    await r.fulfill({
      json: {
        revision: 0,
        account: {
          id: "fixture-account",
          email: "fixture@example.invalid",
          name: "Owner",
        },
        learners: [
          { id: "a", track: "adult", display_name: "Adult learner" },
          { id: "y", track: "young", display_name: "Young creator" },
        ],
        shared: [],
        state: {
          records: [],
          profiles: {
            adult: {
              ...empty(),
              completed: ["day-1"],
              minutes: 17,
              answers: { "day-1": "2 seconds" },
            },
            young: empty(),
          },
          learner: "adult",
          theme: "dark",
        },
      },
    });
  });
  await page.route("**/api/curriculum", respond);
  await page.goto("/__curriculum_test");
  return saves;
}
test("cloud reader uses published DB titles/content/order/prerequisites and retains old completion", async ({
  page,
}) => {
  const c = authoredCatalog();
  c.lessons[0].title = "Database-published frame study";
  c.lessons[0].simple =
    "This explanation comes from the published database response, not the bundled introduction.";
  const saves = await harness(page, (r) => r.fulfill({ json: c }));
  await page
    .getByRole("button", { name: "Daily lessons", exact: false })
    .first()
    .click();
  await expect(
    page.getByText("30 database-published lessons are available."),
  ).toBeVisible();
  await page
    .getByRole("button", { name: /DAY 01 Database-published frame study/ })
    .click();
  await expect(
    page.getByRole("heading", {
      name: "Database-published frame study",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByText(c.lessons[0].simple, { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "You’ve completed this lesson.",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Next lesson", exact: true }).click();
  await expect(
    page.getByRole("button", {
      name: "Prerequisite: Database-published frame study",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Next lesson", exact: true }).click();
  await expect(
    page.getByRole("heading", {
      name: "Falling objects: gravity, weight and impact",
      exact: true,
    }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Open your workspace", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Title / name" })
    .fill("Database lesson assignment");
  await page
    .getByRole("combobox", { name: "Lesson", exact: true })
    .selectOption("Day 1: Database-published frame study");
  await page
    .getByRole("button", { name: "Save learning project", exact: true })
    .click();
  await expect(page.getByText("Saved to cloud", { exact: true })).toBeVisible();
  await expect.poll(() => saves.length).toBeGreaterThan(0);
  const last = saves.at(-1) as {
    state: {
      records: { lesson: string }[];
      profiles: {
        adult: { completed: string[] };
        young: { completed: string[] };
      };
    };
  };
  expect(last.state.profiles.adult.completed).toEqual(["day-1"]);
  expect(last.state.profiles.young.completed).toEqual([]);
  expect(last.state.records[0].lesson).toBe(
    "Day 1: Database-published frame study",
  );
  expect(
    await page.evaluate(() => localStorage.getItem("animation-academy-v1")),
  ).toBeNull();
});
test("database loading, empty, network error and invalid-content states never silently use bundled lessons", async ({
  page,
}) => {
  let release: () => void = () => {};
  const wait = new Promise<void>((r) => {
    release = r;
  });
  let mode = "loading";
  await harness(page, async (r) => {
    if (mode === "loading") await wait;
    if (mode === "error") {
      await r.fulfill({
        status: 503,
        json: { error: "Curriculum fixture unavailable" },
      });
      return;
    }
    if (mode === "invalid") {
      await r.fulfill({ json: { format: 1, lessons: [{ id: "draft-leak" }] } });
      return;
    }
    if (mode === "ready") {
      await r.fulfill({ json: authoredCatalog() });
      return;
    }
    const empty: Catalog = {
      format: 1,
      stages: [],
      lessons: [],
      order: [],
      versions: {},
      prerequisites: {},
    };
    await r.fulfill({ json: empty });
  });
  await expect(
    page.getByRole("heading", { name: "Loading published lessons…" }),
  ).toBeVisible();
  mode = "empty";
  release();
  await expect(
    page.getByRole("heading", { name: "No published lessons yet" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Daily lessons", exact: false }),
  ).toHaveCount(0);
  mode = "error";
  await page.getByRole("button", { name: "Retry curriculum load" }).click();
  await expect(page.getByRole("alert")).toContainText(
    "Curriculum fixture unavailable",
  );
  mode = "invalid";
  await page.getByRole("button", { name: "Retry curriculum load" }).click();
  await expect(
    page.getByRole("heading", { name: "Unable to load published lessons" }),
  ).toBeVisible();
  mode = "ready";
  await page.getByRole("button", { name: "Retry curriculum load" }).click();
  await expect(
    page.getByRole("button", { name: "Daily lessons", exact: false }).first(),
  ).toBeVisible();
  await page.getByRole("button", { name: "My progress", exact: true }).click();
  await expect(page.getByText("1 / 30", { exact: true })).toBeVisible();
});

test("cloud draft failure/retry/conflict UI preserves unsaved text and exports it (mock transport, not hosted proof)", async ({
  page,
}) => {
  const c = authoredCatalog();
  await harness(page, (r) => r.fulfill({ json: c }));
  await page
    .getByRole("button", { name: "Daily lessons", exact: false })
    .first()
    .click();
  await page.getByRole("button", { name: /DAY 01/ }).click();
  // Let initial snapshot/theme settle before inducing network outcomes.
  await expect(page.getByText("Saved to cloud", { exact: true })).toBeVisible();
  const sent: any[] = [];
  let outcome: "failed" | "saved" | "conflict" = "failed";
  await page.route("**/api/cloud", async (r) => {
    if (r.request().method() !== "POST") {
      await r.fallback();
      return;
    }
    const body = r.request().postDataJSON();
    sent.push(body);
    if (outcome === "failed") await r.abort("failed");
    else if (outcome === "conflict")
      await r.fulfill({
        status: 409,
        json: { error: "Another tab saved first" },
      });
    else await r.fulfill({ json: { revision: body.revision + 1 } });
  });
  const response = page.getByRole("textbox", {
    name: "Your response to question 1",
    exact: true,
  });
  await response.fill("First draft survives a failed cloud save.");
  await expect(
    page.getByText("Save failed — changes not saved", { exact: true }),
  ).toBeVisible();
  outcome = "saved";
  await page.getByRole("button", { name: "Retry save", exact: true }).click();
  await expect(page.getByText("Saved to cloud", { exact: true })).toBeVisible();
  expect(sent[1]).toEqual(sent[0]);
  outcome = "conflict";
  await response.fill("New draft after the other tab saved.");
  await expect(
    page.getByText("Cloud conflict — changes not saved", { exact: true }),
  ).toBeVisible();
  await expect(response).toHaveValue("New draft after the other tab saved.");
  const downloadPromise = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Export current work", exact: true })
    .click();
  const download = await downloadPromise;
  const stream = await download.createReadStream();
  let text = "";
  for await (const data of stream!) text += data.toString();
  expect(text).toContain("New draft after the other tab saved.");
  await expect(
    page.getByRole("button", { name: "Reload cloud copy" }),
  ).toBeVisible();
});
