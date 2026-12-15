import { test, expect } from "@playwright/test";
test("motion explorer steps symbolic frames and keeps fictional action evidence unapproved", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("button", { name: "Daily lessons", exact: false })
    .first()
    .click();
  await page.getByRole("button", { name: /DAY 15 Direct one/ }).click();
  const explorer = page.getByRole("region", {
    name: "Frame-by-frame motion explorer",
  });
  await expect(explorer.getByRole("status")).toContainText("Walk · Frame 1/8");
  await explorer
    .getByRole("combobox", { name: "Motion study" })
    .selectOption("Run");
  await explorer.getByRole("slider", { name: "Frame number" }).fill("4");
  await expect(explorer.getByRole("img")).toHaveAttribute(
    "aria-label",
    "Run frame 4: Flight",
  );
  await explorer
    .getByRole("button", { name: "Next frame", exact: true })
    .click();
  await expect(explorer.getByRole("status")).toContainText("Opposite contact");
  const studies = page.getByRole("region", {
    name: "Design and visual production studies",
  });
  await expect(studies).toContainText("Do not rehearse strikes");
  await studies
    .getByRole("button", {
      name: "Create design evidence: Fictional action silhouettes and safe cartoon impacts",
      exact: true,
    })
    .click();
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  const draft = state.records.find(
    (r: { designStudy?: string }) => r.designStudy === "cartoon-action",
  );
  expect(draft.status).toBe("Draft");
  expect(draft.notes).toContain("no real contact");
  expect(state.profiles.adult.completed).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBe(true);
});
