import { test, expect } from "@playwright/test";
test("evidence dashboard is explicit about empty practice and uncertified competency", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Assessments", exact: true }).click();
  const dashboard = page.getByRole("region", {
    name: "Learning evidence and development",
  });
  await expect(dashboard).toBeVisible();
  await expect(
    dashboard.getByText("Competency needs reviewed practical evidence.", {
      exact: true,
    }),
  ).toBeVisible();
  await expect(dashboard.getByRole("status")).toContainText(
    "No assessment or practice evidence yet",
  );
  await expect(dashboard).toContainText(
    "Stage 1: 0 lessons with workspace practice; 0 with linked version evidence.",
  );
  await page.reload();
  await page.getByRole("button", { name: "Assessments", exact: true }).click();
  await expect(dashboard.getByRole("status")).toContainText(
    "No assessment or practice evidence yet",
  );
});
