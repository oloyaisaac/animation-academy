import { test, expect } from "@playwright/test";

test("advanced learning days carry their own further reading, separate from the parent lesson", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  await page
    .getByRole("button", { name: "Advanced learning days", exact: true })
    .first()
    .click();
  await page
    .getByRole("button", { name: /Three concepts, one causal engine/ })
    .first()
    .click();
  const region = page.getByRole("region", {
    name: "Further reading for this lesson",
  });
  await expect(region).toBeVisible();
  await expect(region.locator('a[href^="https://"]')).toHaveCount(2);
  await expect(region.getByText("Wants vs. needs", { exact: false }).first()).toBeVisible();
  await expect(region.getByText("Story spine", { exact: false }).first()).toBeVisible();
  await expect(
    region.getByText("How it clarifies this lesson:", { exact: false }).first(),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBe(true);
  await page
    .getByRole("button", { name: "All advanced learning days", exact: true })
    .click();
});

test("the resource library indexes the further-reading directory without claiming access", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  await page
    .getByRole("button", { name: "Resource library", exact: true })
    .first()
    .click();
  const directory = page.locator("details.lesson-references");
  await expect(directory).toBeVisible();
  await directory.getByText(/Further-reading directory/).click();
  await expect(
    directory.getByText(/checked pages used inside the lessons/).first(),
  ).toBeVisible();
  await expect(
    directory.getByText(/proves no installation, account access/).first(),
  ).toBeVisible();
  await expect(directory.locator('a[href^="https://"]').first()).toBeVisible();
});
