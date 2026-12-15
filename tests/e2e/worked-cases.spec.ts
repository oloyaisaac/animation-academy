import { test, expect } from "@playwright/test";
test("complete pilot is readable, saves versioned original analysis without completion, and environment masters download on mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const open = async (name: RegExp) => {
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page
      .getByRole("button", { name: "Daily lessons", exact: false })
      .first()
      .click();
    await page.getByRole("button", { name }).click();
  };
  await open(/DAY 06 Write a short episode script/);
  const cases = page.getByRole("region", {
    name: "Complete original worked cases",
  });
  await cases
    .getByText("Pilot screenplay — THE LIGHT THAT ARRIVED TOGETHER", {
      exact: true,
    })
    .click();
  await expect(cases.getByText(/END OF PILOT\./)).toBeVisible();
  const save = cases.getByRole("button", { name: /Save case analysis:/ });
  await save.click();
  await expect(cases.getByRole("status")).toContainText("at least 40");
  const response =
    "Scene six replaces a stated moral with a costly visible badge choice. I would shorten the repeated shortcut search in scene four while preserving the boat decision.";
  await cases.getByRole("textbox").fill(response);
  await save.click();
  await cases
    .getByRole("textbox")
    .fill(response + " Revised after comparing the ending tag payoff.");
  await save.click();
  await page.reload();
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  const records = state.records.filter(
    (r: any) => r.workedCase === "lantern-route-pilot",
  );
  expect(records).toHaveLength(1);
  expect(records[0].version).toBe(2);
  expect(records[0].history).toHaveLength(1);
  expect(records[0].status).toBe("Draft");
  expect(state.profiles.adult.completed).toEqual([]);
  expect(state.profiles.young.completed).toEqual([]);
  await open(/DAY 12/);
  const world = page.getByRole("region", {
    name: "Complete original worked cases",
  });
  await world
    .getByText("Original map and three reusable location layer sets", {
      exact: true,
    })
    .click();
  await expect(
    world.getByRole("img", { name: /Lantern Route original world map/ }),
  ).toBeVisible();
  for (const name of ["workshop", "dock", "beacon"]) {
    await expect(
      world.getByRole("link", {
        name: `Download ${name} layered source (OpenRaster)`,
      }),
    ).toHaveAttribute("href", `/examples/series/${name}-layers.ora`);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
