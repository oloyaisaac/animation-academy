import { test, expect } from "@playwright/test";
import { lessons } from "../../src/lib/curriculum";
import { saveRecord } from "../../src/lib/studio";
test("household review persists rubric observations and milestone history without completing a lesson", async ({
  page,
}) => {
  const r = saveRecord(undefined, {
    kind: "workspace",
    title: "Original flipbook evidence",
    owner: "shared",
    status: "Submitted",
    lesson: `Day ${lessons[0].day}: ${lessons[0].title}`,
  });
  await page.addInitScript((record) => {
    if (localStorage.getItem("review-test-seeded")) return;
    const p = () => ({
      completed: [],
      minutes: 0,
      answers: {},
      reflections: {},
      dates: [],
    });
    localStorage.setItem(
      "animation-academy-v1",
      JSON.stringify({
        records: [record],
        profiles: { adult: p(), young: p() },
        learner: "adult",
        theme: "dark",
      }),
    );
    localStorage.setItem("review-test-seeded", "true");
  }, r);
  await page.goto("/");
  await page.getByRole("button", { name: "Assessments", exact: true }).click();
  const panel = page.getByRole("region", {
    name: "Household evidence reviews",
  });
  await panel
    .getByRole("combobox", { name: "Review target", exact: true })
    .selectOption("stage:1");
  await panel
    .getByRole("combobox", { name: "Submitted workspace evidence" })
    .selectOption(r.id);
  await panel
    .getByLabel("Reviewer name or household role")
    .fill("Adult partner");
  for (let i = 1; i <= 3; i++) {
    await panel
      .getByLabel(`Observation for criterion ${i}`, { exact: true })
      .fill(`Observed comparison ${i} in the original flipbook and revision.`);
    await panel
      .getByLabel(`Criterion ${i} demonstrated in this evidence version`, {
        exact: true,
      })
      .check();
  }
  await panel
    .getByLabel("Review feedback", { exact: true })
    .fill("The revised spacing makes the acceleration clear.");
  await panel
    .getByLabel("Next practice action", { exact: true })
    .fill("Test a heavier ball with the same frame count.");
  await panel.getByRole("button", { name: "Save household review" }).click();
  await expect(
    panel.getByRole("heading", { name: "Stage 1 project checkpoint — Passed" }),
  ).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: "Assessments", exact: true }).click();
  await expect(panel).toContainText(
    "1 project checkpoints recorded Passed (household assessment).",
  );
  const p = await page.evaluate(
    () => JSON.parse(localStorage.getItem("animation-academy-v1")!).profiles,
  );
  expect(p.adult.completed).toEqual([]);
  expect(p.young.evidenceReviews).toBeUndefined();
  expect(p.adult.evidenceReviews[0].recordVersion).toBe(1);
  await panel.getByText("Saved rubric observations", { exact: true }).click();
  await expect(panel).toContainText("Observed comparison 1");
});
