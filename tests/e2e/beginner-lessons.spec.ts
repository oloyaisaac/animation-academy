import { test, expect } from "@playwright/test";
test("three expanded lessons render on mobile with two relevant video links, distinct briefs and gated solutions", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  const titles = [
    "Eight-card dot crossing: from marks to motion",
    "Plan a flexible ball without hiding the floor",
    "Two equal falls, two different impacts",
  ];
  const scenarios = [
    "The notice disappears before it can be read",
    "The ball must be mistaken for neither a puddle nor a stone",
    "The director asks for weight without changing the cut",
  ];
  for (let i = 0; i < 3; i++) {
    const notes = page.getByRole("region", {
      name: "Complete beginner study notes",
    });
    await expect(
      notes.getByRole("heading", { name: titles[i], exact: true }),
    ).toBeVisible();
    await expect(
      notes.getByRole("heading", { name: "Vocabulary in use" }),
    ).toBeVisible();
    // The div is intentionally only a labelled group; fall back to its aria label.
    const group = page.locator(
      '[aria-label="Verified daily video selections"]',
    );
    await expect(
      group.locator('a[href^="https://www.youtube.com/watch?v="]'),
    ).toHaveCount(2);
    await expect(group.locator("details")).toHaveCount(2);
    await expect(
      page
        .getByRole("region", { name: "Daily knowledge practice" })
        .getByRole("textbox"),
    ).toHaveCount(5);
    await expect(
      page.getByText(scenarios[i], { exact: false }).first(),
    ).toBeVisible();
    await expect(
      page.getByText("Model approach — available after submission", {
        exact: true,
      }),
    ).toHaveCount(0);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    ).toBe(true);
    if (i < 2)
      await page
        .getByRole("button", { name: "Next lesson", exact: true })
        .click();
  }
  const saved = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  expect(saved.profiles.adult.completed).toEqual([]);
  expect(saved.profiles.young.completed).toEqual([]);
  await page.reload();
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  await expect(
    page.getByRole("region", { name: "Complete beginner study notes" }),
  ).toBeVisible();
});
