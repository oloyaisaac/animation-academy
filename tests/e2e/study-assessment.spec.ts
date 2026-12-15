import { test, expect } from "@playwright/test";
test("study assessment blocks empty evidence and retains versioned answers after reload without progress awards", async ({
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
  const article = page
    .getByRole("region", { name: "Advanced story laboratory" })
    .locator("article")
    .first();
  await article
    .locator("summary")
    .filter({ hasText: "Evidence assessment and linked references:" })
    .click();
  const save = article.getByRole("button", {
    name: /Save assessment response:/,
  });
  await save.click();
  await expect(article.getByRole("status")).toContainText(
    "Add an inspectable artifact",
  );
  await article
    .getByRole("textbox", { name: /Artifact\/version reference/ })
    .fill("Original paper storyboard, version 2, panels 1–6");
  await article
    .getByRole("textbox", { name: /Transfer explanation/ })
    .fill(
      "I revised the final choice so the planted seed clearly causes the lamp to glow, visible in panels four and five.",
    );
  await article.getByRole("combobox").first().selectOption("2");
  await save.click();
  const getEvidence = () =>
    page.evaluate(() =>
      JSON.parse(localStorage.getItem("animation-academy-v1")!).records.filter(
        (r: any) => r.studyAssessment,
      ),
    );
  const completed = await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem("animation-academy-v1")!);
    return [s.profiles.adult.completed, s.profiles.young.completed];
  });
  expect(completed).toEqual([[], []]);
  const evidence = await getEvidence();
  expect(evidence).toHaveLength(1);
  expect(evidence[0].studyAssessment.ratings).toEqual([2, 0, 0]);
  expect(evidence[0].studyAssessment.review).toBe("household-self-assessment");
  await page.reload();
  expect(await getEvidence()).toEqual(evidence);
});
