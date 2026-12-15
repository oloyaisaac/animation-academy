import { test, expect } from "@playwright/test";
test("two-format metadata review saves unapproved Studio assembly and reports missing QA", async ({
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
    await page.getByRole("button", { name: /DAY 20 Export/ }).click();
  };
  await open();
  const bench = page.getByRole("region", {
    name: "Two-format delivery review",
  });
  await bench
    .getByRole("button", { name: "Save delivery review draft" })
    .click();
  await expect(bench.getByRole("status")).toContainText(
    "Provide output references",
  );
  for (const orientation of ["Horizontal", "Vertical"]) {
    await bench
      .getByRole("textbox", {
        name: `${orientation} output reference`,
        exact: true,
      })
      .fill(`Studio ${orientation}_v1.mp4`);
    await bench
      .getByRole("spinbutton", { name: `${orientation} seconds`, exact: true })
      .fill("40");
  }
  await bench
    .getByRole("button", { name: "Save delivery review draft" })
    .click();
  await expect(bench.getByRole("status")).toContainText(
    "playback review is outstanding",
  );
  await page.reload();
  await open();
  await expect(
    bench.getByRole("textbox", {
      name: "Horizontal output reference",
      exact: true,
    }),
  ).toHaveValue("Studio Horizontal_v1.mp4");
  const s = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  const record = s.records.find(
    (r: { deliveryReview?: unknown }) => r.deliveryReview,
  );
  expect(record.kind).toBe("assembly");
  expect(record.status).toBe("Draft");
  expect(record.deliveryReview.playback).toBe(false);
  expect(s.profiles.adult.completed).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBe(true);
});
