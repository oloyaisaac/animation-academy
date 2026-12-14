import { test, expect } from "@playwright/test";
test("design/world/boards studies navigate and save evidence; timing rejects invalid shot IDs", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const open = async (title: string) => {
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page
      .getByRole("button", { name: "Daily lessons", exact: false })
      .first()
      .click();
    await page.getByRole("button", { name: new RegExp(title) }).click();
  };
  await open("DAY 07 A silhouette");
  const lab = page.getByRole("region", {
    name: "Design and visual production studies",
  });
  await expect(
    lab.getByRole("heading", {
      name: "Construction, silhouette and costume tests",
      exact: true,
    }),
  ).toBeVisible();
  await lab
    .getByRole("button", {
      name: "Create design evidence: Construction, silhouette and costume tests",
      exact: true,
    })
    .click();
  await open("DAY 08 Build your first");
  await lab
    .getByRole("button", {
      name: "Create design evidence: Acting sheets and a usable character bible",
      exact: true,
    })
    .click();
  await open("DAY 12 Environments");
  await expect(lab.getByRole("heading", { level: 3 })).toHaveCount(3);
  await lab
    .getByRole("button", {
      name: "Create design evidence: Lighting, reusable locations and continuity",
      exact: true,
    })
    .click();
  await lab
    .getByRole("button", {
      name: "Create design evidence: Keep the series world reusable across episodes",
      exact: true,
    })
    .click();
  await open("DAY 05 A character");
  await expect(
    lab.getByRole("heading", {
      name: "Build a world with consequences, not just names",
      exact: true,
    }),
  ).toBeVisible();
  await open("DAY 09 Tell the story");
  await expect(lab).toContainText("Camera grammar");
  await open("DAY 10 Continuity");
  await expect(lab.getByRole("status")).toContainText("40.00 seconds");
  await lab
    .getByRole("textbox", { name: "Shot ID, frames (one per line)" })
    .fill("S01,36");
  await expect(lab.getByRole("status")).toContainText("3.00 seconds");
  await lab
    .getByRole("textbox", { name: "Shot ID, frames (one per line)" })
    .fill("S01,36\nS01,36");
  await expect(lab.getByRole("status")).toContainText("unique shot IDs");
  await lab
    .getByRole("button", {
      name: "Create design evidence: Time the animatic and revise the rhythm",
      exact: true,
    })
    .click();
  await page.reload();
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  expect(
    state.records.filter((r: { designStudy?: string }) => r.designStudy),
  ).toHaveLength(5);
  expect(state.profiles.adult.completed).toEqual([]);
  expect(state.profiles.young.completed).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBe(true);
});
