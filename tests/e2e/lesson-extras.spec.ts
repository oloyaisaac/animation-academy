import { test, expect } from "@playwright/test";

test("a lesson shows an original worked figure, a book citation without links and a link check note", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  await page.getByRole("button", { name: "Next lesson", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "A bouncing ball that feels alive" }),
  ).toBeVisible();
  const figures = page.getByRole("region", {
    name: "Worked figures drawn for this lesson",
  });
  await expect(figures).toBeVisible();
  await expect(figures.locator("figure svg")).toHaveCount(1);
  await expect(figures.getByText("authored", { exact: false }).first()).toBeVisible();

  const books = page.getByRole("region", {
    name: "Book references for this lesson",
  });
  await expect(books).toBeVisible();
  await expect(books.locator('a[href^="http"]')).toHaveCount(0);
  await expect(
    books.getByText(/The Animator.s Survival Kit/).first(),
  ).toBeVisible();

  // Every video states what the link check did and did not prove.
  const videos = page.getByLabel("Verified daily video selections");
  await expect(videos).toBeVisible();
  await expect(
    videos.getByText(/not a playback test|not a playback/i).first(),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Open the printable pack for stage/ }),
  ).toHaveAttribute("href", /^\/packs\/stage-\d+\.html$/);
});

test("a stage 6 day carries a craft-only route that needs no generator", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  await page
    .getByRole("button", { name: "Advanced learning days", exact: true })
    .first()
    .click();
  await page
    .getByRole("button", { name: /From art brief to a production asset pack/ })
    .first()
    .click();
  const route = page.getByRole("region", {
    name: "Craft-first route for this lesson",
  });
  await expect(route).toBeVisible();
  await expect(route.getByText("Do this instead:")).toBeVisible();
  await expect(route.getByText("How you know it worked:")).toBeVisible();
  await expect(route.locator("li").first()).toBeVisible();
  await expect(route.getByText(/not mastery/, { exact: false })).toBeVisible();
});

test("a learner can record a local video problem without claiming review", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  await page.getByRole("button", { name: "Next lesson", exact: true }).click();
  const details = page
    .locator("details")
    .filter({ hasText: "Something wrong with this video?" })
    .first();
  await details.locator("summary").click();
  await expect(details).toHaveAttribute("open", "");
  await details.getByLabel("What went wrong here").selectOption("Does not load");
  await details
    .getByLabel("What you saw")
    .fill("The page opened but the player stayed black.");
  await details.getByRole("button", { name: "Save this video problem" }).click();
  await expect(details.getByRole("status")).toHaveText(/Saved in this browser/);
  const stored = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-video-reports")!),
  );
  expect(stored.reports).toHaveLength(1);
  expect(stored.reports[0].basis).toBe("learner-reported");
  expect(stored.reports[0].detail).toContain("black");
});

test("rubric progression stays empty until a household review is saved", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  await page.getByRole("button", { name: "My progress", exact: true }).click();
  const progression = page.getByRole("region", {
    name: "Rubric progression from saved reviews",
  });
  await progression.scrollIntoViewIfNeeded();
  await expect(progression).toBeVisible();
  await expect(
    progression.getByText("No household review is saved", { exact: false }),
  ).toBeVisible();
  await expect(
    progression.getByText(/independent certification/, { exact: false }),
  ).toHaveCount(0);
});

test("printable stage packs are served as offline pages", async ({ page }) => {
  const response = await page.request.get("/packs/stage-6.html");
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toContain("printable study pack");
  expect(html).not.toContain("<script");
  expect(html).toContain("Craft-first route");
  const index = await page.request.get("/packs/index.html");
  expect(index.status()).toBe(200);
  expect(await index.text()).toContain("stage-12.html");
});
