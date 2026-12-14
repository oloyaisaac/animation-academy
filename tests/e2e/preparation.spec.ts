import { test, expect } from "@playwright/test";
test("preparation persists per-learner readiness and versions evidence drafts without claiming skill completion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const nav = async () => {
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page
      .getByRole("button", { name: "Before you start", exact: true })
      .click();
  };
  await nav();
  const centre = page.getByRole("region", {
    name: "Before you start preparation",
  });
  await expect(centre.getByRole("heading", { level: 1 })).toHaveText(
    "Before you start",
  );
  await centre.getByRole("checkbox").first().check();
  await centre
    .getByLabel("Setup notes, restore result and remaining unknowns")
    .fill("Restored an original small flipbook note from a second copy.");
  await expect(centre).toContainText("1 / 8 readiness checks recorded");
  await centre
    .getByRole("button", {
      name: "Save preparation evidence draft to workspace",
    })
    .click();
  await centre
    .getByRole("button", {
      name: "Save preparation evidence draft to workspace",
    })
    .click();
  await page.reload();
  await nav();
  await expect(centre.getByRole("checkbox").first()).toBeChecked();
  await expect(
    centre.getByLabel("Setup notes, restore result and remaining unknowns"),
  ).toHaveValue("Restored an original small flipbook note from a second copy.");
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  expect(state.profiles.adult.completed).toEqual([]);
  expect(state.profiles.young.preparation).toBeUndefined();
  const evidence = state.records.filter(
    (r: { preparationRecord?: boolean }) => r.preparationRecord,
  );
  expect(evidence).toHaveLength(1);
  expect(evidence[0].version).toBe(2);
  expect(evidence[0].history).toHaveLength(1);
  expect(evidence[0].status).toBe("Draft");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  for (const link of await centre.getByRole("link").all())
    expect(await link.getAttribute("href")).toMatch(
      /^https:\/\/(krita.org|www.blender.org)\//,
    );
});
