import { test, expect } from "@playwright/test";
test("identity ledger blocks empty approvals, versions reviews and restores per learner evidence", async ({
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
    await page.getByRole("button", { name: /DAY 14 Review twenty/ }).click();
  };
  await open();
  const ledger = page.getByRole("region", {
    name: "Twenty-variant identity review",
  });
  await ledger
    .getByRole("button", { name: "Save identity review ledger" })
    .click();
  await expect(ledger.getByRole("status")).toContainText("Name the master");
  await ledger
    .getByRole("textbox", { name: "Master reference and version" })
    .fill("Tavi master v1");
  await ledger.getByText("V01: Front / Stand", { exact: false }).click();
  await ledger
    .getByRole("combobox", { name: "Decision for V01", exact: true })
    .selectOption("Approve");
  await ledger
    .getByRole("button", { name: "Save identity review ledger" })
    .click();
  await expect(ledger.getByRole("status")).toContainText("Approval requires");
  await ledger
    .getByRole("textbox", { name: "Output reference for V01", exact: true })
    .fill("Paper sheet 01, original Tavi front");
  for (const check of ["identity", "proportions", "clothes", "face"])
    await ledger
      .getByRole("checkbox", {
        name: `V01 ${check} matches master`,
        exact: true,
      })
      .check();
  await ledger
    .getByRole("textbox", { name: "Review reason for V01", exact: true })
    .fill("Bag attachment and head ratio match the original master.");
  await ledger
    .getByRole("button", { name: "Save identity review ledger" })
    .click();
  await expect(ledger.getByRole("status")).toContainText("1/20");
  await page.reload();
  await open();
  await expect(
    ledger.getByRole("textbox", { name: "Master reference and version" }),
  ).toHaveValue("Tavi master v1");
  await expect(
    ledger.getByText("V01: Front / Stand · Approve", { exact: true }),
  ).toBeVisible();
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  expect(
    state.records.filter((r: { identityLedger?: boolean }) => r.identityLedger),
  ).toHaveLength(1);
  expect(state.profiles.adult.completed).toEqual([]);
  expect(state.profiles.young.completed).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBe(true);
});
