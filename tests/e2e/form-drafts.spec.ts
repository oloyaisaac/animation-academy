import { test, expect } from "@playwright/test";
test("unfinished daily responses survive reload without becoming attempts or crossing learner profiles", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  const response = page.getByRole("textbox", {
    name: "Your response to question 1",
    exact: true,
  });
  await response.fill("Unfinished private explanation, not submitted.");
  await page.reload();
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  await expect(response).toHaveValue(
    "Unfinished private explanation, not submitted.",
  );
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  expect(JSON.stringify(state.profiles.adult.formDrafts)).toContain(
    "Unfinished private explanation, not submitted.",
  );
  expect(state.profiles.young.formDrafts).toBeUndefined();
  expect(state.profiles.adult.dailyLearning?.attempts ?? []).toHaveLength(0);
});
