import { test, expect } from "@playwright/test";
test("story studies create versioned evidence and unapproved Studio pilot without replacing work", async ({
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
    .getByRole("button", { name: /DAY 06 Write a short episode script/ })
    .click();
  const lab = page.getByRole("region", { name: "Advanced story laboratory" });
  await expect(lab).toBeVisible();
  await expect(lab.getByRole("heading", { level: 3 })).toHaveCount(3);
  await lab
    .getByRole("button", {
      name: "Create evidence draft: Complete and revise an original pilot screenplay",
      exact: true,
    })
    .click();
  await lab
    .getByRole("button", {
      name: "Create evidence draft: Complete and revise an original pilot screenplay",
      exact: true,
    })
    .click();
  await lab
    .getByRole("button", {
      name: "Create Studio pilot script draft",
      exact: true,
    })
    .click();
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem("animation-academy-v1")!);
    s.records.find((r: { kind: string }) => r.kind === "episodes").script =
      "MY ORIGINAL FINISHED OPENING";
    localStorage.setItem("animation-academy-v1", JSON.stringify(s));
  });
  await page.reload();
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("button", { name: "Daily lessons", exact: false })
    .first()
    .click();
  await page
    .getByRole("button", { name: /DAY 06 Write a short episode script/ })
    .click();
  await lab
    .getByRole("button", {
      name: "Create Studio pilot script draft",
      exact: true,
    })
    .click();
  const s = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  const drafts = s.records.filter(
    (r: { storyStudy?: string }) => r.storyStudy === "pilot-draft",
  );
  expect(drafts).toHaveLength(2);
  expect(
    drafts.every(
      (r: { status: string; owner: string; version: number }) =>
        r.status === "Draft" && r.owner === "adult" && r.version === 2,
    ),
  ).toBe(true);
  expect(
    drafts.find((r: { kind: string }) => r.kind === "episodes").script,
  ).toBe("MY ORIGINAL FINISHED OPENING");
  expect(s.profiles.adult.completed).toEqual([]);
  expect(s.profiles.young.completed).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBe(true);
});
