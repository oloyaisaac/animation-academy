import { test, expect } from "@playwright/test";
test("resource directory filters capstone studies and opens existing lesson with actual teaching", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Resource library", exact: true })
    .click();
  const directory = page.getByRole("region", {
    name: "Advanced practical study directory",
  });
  await expect(directory.getByRole("status")).toContainText(
    "50 practical studies",
  );
  await directory
    .getByRole("combobox", { name: "Major task for practical studies" })
    .selectOption("30");
  await expect(directory.getByRole("status")).toContainText(
    "2 practical studies",
  );
  await directory
    .getByText("Browse matching practical studies", { exact: true })
    .click();
  await directory
    .getByRole("button", {
      name: "Open study lesson: Original short-film capstone: prove the complete chain",
      exact: true,
    })
    .click();
  await expect(
    page.getByRole("heading", {
      name: "Publish responsibly and plan ahead",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("region", { name: "Short and feature evidence gates" }),
  ).toBeVisible();
});
