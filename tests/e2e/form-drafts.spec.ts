import { test, expect } from "@playwright/test";
test("unfinished daily responses survive reload without becoming attempts or crossing learner profiles", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  const response = page.getByRole("textbox", {
    name: "Your response to question 1",
    exact: true,
  });
  await response.fill("Unfinished private explanation, not submitted.");
  await page.reload();
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  await expect(response).toHaveValue(
    "Unfinished private explanation, not submitted.",
  );
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  expect(JSON.stringify(state.profiles.adult.formDrafts)).toContain(
    "Unfinished private explanation, not submitted.",
  );
  expect(state.profiles.young.formDrafts).toBeUndefined();
  expect(state.profiles.adult.dailyLearning?.attempts ?? []).toHaveLength(0);
});

test("malformed restored answers warn without crashing and recover on edit", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  await page
    .getByRole("textbox", { name: "Your response to question 1", exact: true })
    .fill("seed");
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem("animation-academy-v1")!);
    const k = Object.keys(s.profiles.adult.formDrafts).find((k) =>
      k.includes("knowledge:"),
    )!;
    s.profiles.adult.formDrafts[k] = { invalid: { nested: "not text" } };
    localStorage.setItem("animation-academy-v1", JSON.stringify(s));
  });
  await page.reload();
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  await expect(page.locator(".import-review[role=alert]")).toContainText(
    "incompatible saved form draft",
  );
  const input = page.getByRole("textbox", {
    name: "Your response to question 1",
    exact: true,
  });
  await expect(input).toHaveValue("");
  await input.fill("Recovered valid response");
  await expect(input).toHaveValue("Recovered valid response");
});

test("advanced day questions/drafts stay scoped and practiced study is the actual Brain source", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Advanced learning days", exact: true })
    .click();
  const opens = page.getByRole("button", { name: /Open daily study:/ });
  await opens.first().click();
  const title = await page.getByRole("heading", { level: 1 }).textContent();
  const response = page.getByRole("textbox", {
    name: "Your response to question 1",
    exact: true,
  });
  await response.fill("My original study response saved before leaving.");
  await page
    .getByRole("button", { name: "All advanced learning days" })
    .click();
  await opens.nth(1).click();
  await expect(response).toHaveValue("");
  await page
    .getByRole("button", { name: "All advanced learning days" })
    .click();
  await opens.first().click();
  await expect(response).toHaveValue(
    "My original study response saved before leaving.",
  );
  await page
    .getByRole("button", { name: "Submit question 1", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Test My Brain", exact: true })
    .click();
  await page
    .getByRole("button", {
      name: /Start .*session|Start grounded|Start test|Build.*session/,
    })
    .click();
  await expect(
    page.getByText(`Source: ${title}`, { exact: false }).first(),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Revisit source advanced study" })
    .first()
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title!);
});

test("Studio editor resumes cancelled input, preserves failed save, and clears draft after successful creation", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: /Studio/, exact: true })
    .first()
    .click();
  await page.getByRole("button", { name: "New animation project" }).click();
  const title = page.getByRole("textbox", { name: "Title / name" });
  await title.fill("Unfinished original production");
  await page
    .getByRole("textbox", { name: "Description", exact: true })
    .fill("A versioned original draft, still planning.");
  await page.getByRole("button", { name: "Close editor" }).click();
  await page.getByRole("button", { name: "New animation project" }).click();
  await expect(title).toHaveValue("Unfinished original production");
  await page.getByRole("button", { name: "Save project", exact: true }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "New animation project" }).click();
  await expect(title).toHaveValue("");
  await title.fill("Discard this scratch idea");
  await page
    .getByRole("button", { name: "Discard unfinished form draft" })
    .click();
  await expect(title).toHaveValue("");
  await page.getByRole("button", { name: "Save project", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("draft manager exports/removes only an explicitly selected learner draft without deleting work", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  await page
    .getByRole("textbox", { name: "Your response to question 1", exact: true })
    .fill("An unfinished thought to discard explicitly.");
  await page.getByRole("button", { name: "Settings", exact: true }).click();
  const manager = page.getByRole("region", {
    name: "Unfinished form draft manager",
  });
  await manager
    .getByText("Inspect and discard individual draft fields")
    .click();
  const before = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  const key = Object.keys(before.profiles.adult.formDrafts).find((k) =>
    k.includes("knowledge:"),
  )!;
  const downloadPromise = page.waitForEvent("download");
  await manager
    .getByRole("button", { name: "Export this learner’s form drafts" })
    .click();
  expect((await downloadPromise).suggestedFilename()).toBe(
    "unfinished-form-drafts.json",
  );
  page.once("dialog", (dialog) => dialog.accept());
  await manager
    .getByRole("button", { name: `Discard draft ${key}`, exact: true })
    .click();
  const after = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  expect(after.profiles.adult.formDrafts[key]).toBeUndefined();
  expect(after.records).toEqual(before.records);
  expect(after.profiles.adult.completed).toEqual(
    before.profiles.adult.completed,
  );
  expect(after.profiles.young).toEqual(before.profiles.young);
});
