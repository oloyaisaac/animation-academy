import { test, expect } from "@playwright/test";
test("glossary filters, saves per learner, follows related terms and opens actual lesson", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Glossary", exact: true }).click();
  const glossary = page.getByRole("region", { name: "Animation glossary" });
  await glossary.getByPlaceholder("Search a term…").fill("Exposure");
  await expect(
    glossary.getByRole("heading", { name: "Exposure", exact: true }),
  ).toBeVisible();
  await glossary
    .getByRole("button", { name: "Save Exposure", exact: true })
    .click();
  await glossary
    .getByRole("checkbox", { name: "Show saved terms only" })
    .check();
  await expect(glossary.getByRole("status")).toContainText("1 terms shown");
  await page.reload();
  await page.getByRole("button", { name: "Glossary", exact: true }).click();
  await glossary
    .getByRole("checkbox", { name: "Show saved terms only" })
    .check();
  await expect(
    glossary.getByRole("button", { name: "Unsave Exposure", exact: true }),
  ).toBeVisible();
  await glossary
    .getByText("Detailed explanation & example", { exact: true })
    .click();
  await expect(glossary).toContainText("six drawings held two frames each");
  await glossary.getByRole("button", { name: "FPS", exact: true }).click();
  await expect(
    glossary.getByRole("heading", { name: "FPS", exact: true }),
  ).toBeVisible();
  await glossary
    .getByText("Detailed explanation & example", { exact: true })
    .click();
  await glossary
    .getByRole("button", { name: "What makes a picture move?", exact: true })
    .click();
  await expect(
    page.getByRole("heading", {
      name: "What makes a picture move?",
      exact: true,
    }),
  ).toBeVisible();
  const p = await page.evaluate(
    () => JSON.parse(localStorage.getItem("animation-academy-v1")!).profiles,
  );
  expect(p.adult.glossaryBookmarks).toEqual(["term:exposure"]);
  expect(p.young.glossaryBookmarks).toBeUndefined();
  expect(p.adult.completed).toEqual([]);
  await page.getByRole("button", { name: "Glossary", exact: true }).click();
  await glossary
    .getByRole("combobox", { name: "Glossary category" })
    .selectOption("World-building");
  await expect(
    glossary.getByRole("heading", { name: "World rule", exact: true }),
  ).toBeVisible();
});
