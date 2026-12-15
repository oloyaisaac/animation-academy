import { test, expect } from "@playwright/test";
test("short and feature reviews reject empty evidence and persist separate unapproved indexes", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const open = async () => {
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page
      .getByRole("button", { name: "Daily lessons", exact: false })
      .first()
      .click();
    await page
      .getByRole("button", { name: /DAY 24 Publish responsibly/ })
      .click();
  };
  await open();
  const studies = page.getByRole("region", {
    name: "Design and visual production studies",
  });
  await studies
    .getByRole("button", {
      name: "Create design evidence: Original short-film capstone: prove the complete chain",
      exact: true,
    })
    .click();
  const gates = page.getByRole("region", {
    name: "Short and feature evidence gates",
  });
  await gates
    .getByText("Short: Original concept and complete script · Open", {
      exact: true,
    })
    .click();
  await gates
    .getByRole("combobox", { name: "Decision for short-story", exact: true })
    .selectOption("Household reviewed");
  await gates
    .getByRole("button", { name: "Save separate pathway review" })
    .click();
  await expect(gates.getByRole("status")).toContainText(
    "requires a saved evidence",
  );
  await gates
    .getByRole("combobox", { name: "Decision for short-story", exact: true })
    .selectOption("Needs revision");
  await gates
    .getByRole("textbox", { name: "Observation for short-story", exact: true })
    .fill("Planning notes exist; actual full script is still missing.");
  await gates
    .getByRole("button", { name: "Save separate pathway review" })
    .click();
  await expect(gates.getByRole("status")).toContainText(
    "Short: 0/6; Feature: 0/5",
  );
  await page.reload();
  await open();
  await expect(
    gates.getByText(
      "Short: Original concept and complete script · Needs revision",
      { exact: true },
    ),
  ).toBeVisible();
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  const review = state.records.find(
    (r: { capstoneReview?: unknown }) => r.capstoneReview,
  );
  expect(review.status).toBe("Draft");
  expect(review.capstoneReview).toHaveLength(11);
  expect(state.profiles.adult.completed).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBe(true);
});
