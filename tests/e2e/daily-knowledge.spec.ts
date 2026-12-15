import { test, expect } from "@playwright/test";
test("five daily questions gate models behind saved attempts, retain revisions and isolate profiles on mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  const practice = page.getByRole("region", {
    name: "Daily knowledge practice",
  });
  await expect(practice.getByRole("textbox")).toHaveCount(5);
  await expect(practice.getByText(/No earlier daily practice/)).toBeVisible();
  await expect(
    practice.getByText(/Explained feedback and model guidance/),
  ).toHaveCount(0);
  await expect(
    practice.getByRole("button", { name: "Submit question 1", exact: true }),
  ).toBeDisabled();
  await practice
    .getByRole("textbox", { name: "Your response to question 1", exact: true })
    .fill("24 frames divided by 12 frames per second is 2 seconds.");
  await practice
    .getByRole("button", { name: "Submit question 1", exact: true })
    .click();
  await practice
    .getByText("Explained feedback and model guidance — question 1", {
      exact: true,
    })
    .click();
  await expect(practice.getByText(/This is comparison guidance/)).toBeVisible();
  await expect(
    practice.getByText(/Explained feedback and model guidance — question 2/),
  ).toHaveCount(0);
  await practice
    .getByRole("textbox", { name: "Your response to question 1", exact: true })
    .fill("A revised answer after comparing the explanation.");
  await practice
    .getByRole("button", { name: "Submit question 1 revision", exact: true })
    .click();
  await expect(
    practice.getByText("Saved attempts (2) — question 1", { exact: true }),
  ).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  await expect(
    practice.getByText("Saved attempts (2) — question 1", { exact: true }),
  ).toBeVisible();
  const saved = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  expect(saved.profiles.adult.dailyLearning.attempts).toHaveLength(2);
  expect(saved.profiles.adult.completed).toEqual([]);
  expect(saved.profiles.young.dailyLearning).toBeUndefined();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});
