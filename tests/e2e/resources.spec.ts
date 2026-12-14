import { test, expect } from "@playwright/test";
test("verified reading studies save per learner, retain metadata and version a real research draft", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const open = async () => {
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page
      .getByRole("button", { name: "Resource library", exact: true })
      .click();
  };
  await open();
  await page.getByRole("button", { name: "Reading", exact: true }).click();
  const panel = page.getByRole("region", {
    name: "Verified resource studies",
  });
  await expect(panel.getByRole("status")).toContainText(
    "7 verified resource studies",
  );
  await panel
    .getByRole("button", { name: "Save resource: Quick Start", exact: true })
    .click();
  await panel
    .getByRole("checkbox", { name: "Show saved resources only" })
    .check();
  await expect(panel.getByRole("status")).toContainText(
    "1 verified resource studies",
  );
  await panel
    .getByText("Practice & self-check: Quick Start", { exact: true })
    .click();
  await panel
    .getByRole("button", {
      name: "Create research evidence draft",
      exact: true,
    })
    .click();
  await panel
    .getByRole("button", {
      name: "Create research evidence draft",
      exact: true,
    })
    .click();
  await page.reload();
  await open();
  await page.getByRole("button", { name: "Reading", exact: true }).click();
  await panel
    .getByRole("checkbox", { name: "Show saved resources only" })
    .check();
  await expect(
    panel.getByRole("link", { name: "Quick Start", exact: true }),
  ).toHaveAttribute(
    "href",
    "https://docs.kdenlive.org/en/getting_started/quickstart.html",
  );
  await expect(panel).toContainText(
    "Kdenlive documentation contributors · Verified 2026-12-14",
  );
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  expect(state.profiles.adult.resourceBookmarks).toEqual([
    "kdenlive-quick-start",
  ]);
  expect(state.profiles.young.resourceBookmarks).toBeUndefined();
  expect(state.profiles.adult.completed).toEqual([]);
  const records = state.records.filter(
    (r: { resourceId?: string }) => r.resourceId === "kdenlive-quick-start",
  );
  expect(records).toHaveLength(1);
  expect(records[0].status).toBe("Draft");
  expect(records[0].version).toBe(2);
  expect(records[0].notes).toContain("MY ORIGINAL OUTPUT");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await panel
    .getByRole("checkbox", { name: "Show saved resources only" })
    .uncheck();
  await panel
    .getByRole("combobox", { name: "Resource type" })
    .selectOption("Book reference");
  await expect(panel.getByRole("status")).toContainText(
    "1 verified resource studies",
  );
  await expect(
    panel.getByRole("link", {
      name: "2.4 Acceleration — College Physics 2e",
      exact: true,
    }),
  ).toBeVisible();
});
