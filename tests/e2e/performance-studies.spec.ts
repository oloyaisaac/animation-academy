import { test, expect } from "@playwright/test";
test("emotion and motion direction assignments persist original practical briefs without completion", async ({
  page,
}) => {
  await page.goto("/");
  const open = async (title: string) => {
    await page
      .getByRole("button", { name: "Daily lessons", exact: false })
      .first()
      .click();
    await page.getByRole("button", { name: new RegExp(title) }).click();
  };
  await open("DAY 08 Build your");
  const studies = page.getByRole("region", {
    name: "Design and visual production studies",
  });
  await expect(
    studies.getByRole("heading", {
      name: "Eight emotions, one recognizable character",
      exact: true,
    }),
  ).toBeVisible();
  await studies
    .getByRole("button", {
      name: "Create design evidence: Eight emotions, one recognizable character",
      exact: true,
    })
    .click();
  await open("DAY 15 Direct one");
  await studies
    .getByRole("button", {
      name: "Create design evidence: Animate five emotional turns and reactions",
      exact: true,
    })
    .click();
  await studies
    .getByRole("button", {
      name: "Create design evidence: Write a motion brief with start, action and end",
      exact: true,
    })
    .click();
  await open("DAY 16 Select clips");
  await studies
    .getByRole("button", {
      name: "Create design evidence: Direct continuity across a small multi-shot performance",
      exact: true,
    })
    .click();
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  expect(
    state.records.filter((r: { designStudy?: string }) =>
      [
        "emotion-language",
        "emotion-timing",
        "motion-direction",
        "motion-multishot",
      ].includes(r.designStudy ?? ""),
    ),
  ).toHaveLength(4);
  expect(state.profiles.adult.completed).toEqual([]);
});
