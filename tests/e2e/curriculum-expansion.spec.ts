import { test, expect } from "@playwright/test";
import { foundationWorkshops } from "../../src/lib/foundation-workshops";
test("foundation navigation, original visuals and verified links on mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  // Open the first lesson from the dashboard, then use explicit recommended ordering.
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  await page.getByRole("button", { name: "Next lesson", exact: true }).click();
  await expect(
    page.getByRole("heading", {
      name: "A bouncing ball that feels alive",
      exact: true,
    }),
  ).toBeVisible();
  for (const w of foundationWorkshops) {
    await page
      .getByRole("button", { name: "Next lesson", exact: true })
      .click();
    await expect(
      page.getByRole("heading", { name: w.title, exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("img", { name: w.visual.caption }),
    ).toBeVisible();
    await expect(page.getByText(w.adult, { exact: true })).toBeVisible();
    // The old generic "Additional reading" link is retired: this day now lists its
    // own reference checks and book citations instead.
    await expect(
      page.locator("a.resource-link").filter({ hasText: "Additional reading" }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("region", { name: "Further reading for this lesson" }),
    ).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    ).toBe(true);
  }
  await page.getByRole("button", { name: "Next lesson", exact: true }).click();
  await expect(
    page.getByRole("heading", {
      name: "A world of animation styles",
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  // No opening/playing action awards any completion.
  expect(
    await page.evaluate(
      () =>
        JSON.parse(localStorage.getItem("animation-academy-v1")!).profiles.adult
          .completed,
    ),
  ).toEqual([]);
});
test("workshop completion needs submitted evidence; version link persists and learner stays isolated", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Daily lessons", exact: false })
    .first()
    .click();
  await page.getByRole("button", { name: /DAY 25 Falling objects/ }).click();
  await page
    .getByRole("button", { name: "Complete this lesson", exact: true })
    .click();
  await expect(page.locator(".assessment-card [role=alert]")).toContainText(
    "practical evidence",
  );
  await page
    .getByRole("button", { name: "Open your workspace", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Title / name" })
    .fill("My falling ball A-B chart");
  await page
    .getByRole("combobox", { name: "Lesson", exact: true })
    .selectOption("Day 25: Falling objects: gravity, weight and impact");
  await page
    .getByRole("combobox", { name: "Status", exact: true })
    .selectOption("Submitted");
  await page
    .getByRole("textbox", { name: "Script, prompt or notes", exact: true })
    .fill(
      "A: evenly spaced. B: gaps grow as 1,3,5,7 units. Same release height; changed contact squash only.",
    );
  await page
    .getByRole("button", { name: "Save learning project", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Daily lessons", exact: false })
    .first()
    .click();
  await page.getByRole("button", { name: /DAY 25 Falling objects/ }).click();
  await page
    .getByRole("textbox", { name: /In the simplified no-air-resistance test/ })
    .fill("No");
  for (const box of await page
    .locator(".assessment-card input[type=checkbox]")
    .all())
    await box.check();
  await page
    .locator(".assessment-card textarea")
    .fill(
      "The revised contact squash changed material while fall timing remained the same.",
    );
  await page
    .getByRole("combobox", { name: /Submitted practical evidence/ })
    .selectOption({ label: "My falling ball A-B chart · v1" });
  await page
    .getByRole("button", { name: "Complete this lesson", exact: true })
    .click();
  await expect(
    page.getByText(/Portfolio evidence: My falling ball A-B chart/),
  ).toBeVisible();
  await page.reload();
  const saved = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  expect(saved.profiles.adult.completed).toEqual(["foundation-weight"]);
  expect(
    saved.profiles.adult.practiceEvidence["foundation-weight"],
  ).toMatchObject({
    recordTitle: "My falling ball A-B chart",
    recordVersion: 1,
    review: "self-assessed",
  });
  expect(saved.profiles.young.completed).toEqual([]);
  expect(saved.records[0].status).toBe("Submitted");
});

test("new vocabulary is searchable in the existing glossary and younger assignment is distinct", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Glossary", exact: true }).click();
  await page
    .getByRole("textbox", { name: "Search a term…" })
    .fill("Centre of mass");
  await expect(
    page.getByRole("heading", { name: "Centre of mass", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".glossary-item")).toHaveCount(1);
  await page.getByRole("button", { name: "Settings", exact: true }).click();
  await page
    .getByRole("button", { name: /Young creator Explorer track/ })
    .click();
  await page
    .getByRole("button", { name: "Daily lessons", exact: false })
    .first()
    .click();
  await page.getByRole("textbox", { name: "Find a lesson…" }).fill("Pendulums");
  await page.getByRole("button", { name: /DAY 26 Pendulums/ }).click();
  await expect(
    page.getByText(foundationWorkshops[1].young, { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(foundationWorkshops[1].adult, { exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("heading", {
      name: "Your knowledge check & reflection",
      exact: true,
    }),
  ).toBeVisible();
});
