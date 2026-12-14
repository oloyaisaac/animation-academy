import { test, expect } from "@playwright/test";
test("explained prompt templates filter and save untested Studio records without progress claims", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("button", { name: "Daily lessons", exact: false })
    .first()
    .click();
  await page
    .getByRole("button", { name: /DAY 11 Write a controllable/ })
    .click();
  const centre = page.getByRole("region", {
    name: "Prompt engineering centre",
  });
  await expect(centre.getByRole("status")).toContainText("7 prompt templates");
  await centre
    .getByRole("combobox", { name: "Template category" })
    .selectOption("Voice");
  await expect(centre.getByRole("status")).toContainText("1 prompt templates");
  await centre
    .getByRole("button", {
      name: "Save untested Studio template: Original dialogue performance",
      exact: true,
    })
    .click();
  await centre
    .getByRole("button", {
      name: "Save untested Studio template: Original dialogue performance",
      exact: true,
    })
    .click();
  await centre
    .getByRole("textbox", { name: "Search explained prompt templates" })
    .fill("notfound");
  await expect(centre).toContainText("No template matches");
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  const rows = state.records.filter(
    (r: { templateId?: string }) => r.templateId === "original-voice",
  );
  expect(rows).toHaveLength(1);
  expect(rows[0].result).toBe("Untested");
  expect(rows[0].status).toBe("Draft");
  expect(rows[0].version).toBe(2);
  expect(state.profiles.adult.completed).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBe(true);
});
