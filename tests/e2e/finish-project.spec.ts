import { test, expect } from "@playwright/test";

test("mobile finish supplement plays real media and imports linked drafts idempotently without learner approval", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("button", { name: "Daily lessons", exact: false })
    .first()
    .click();
  await page.getByRole("button", { name: /DAY 23 / }).click();
  const summary = page
    .locator("summary")
    .filter({ hasText: "New worked finish:" });
  await summary.click();
  const panel = summary.locator("..");
  await expect(
    panel.getByRole("heading", { name: "Three Places, One Question" }),
  ).toBeVisible();
  const video = panel.locator('video[src="/examples/finish-v2/episode.mp4"]');
  await video.evaluate(async (v: HTMLVideoElement) => {
    v.load();
    await new Promise<void>((resolve, reject) => {
      v.onloadedmetadata = () => resolve();
      v.onerror = () => reject(new Error("episode media failed"));
    });
  });
  const media = await video.evaluate((v: HTMLVideoElement) => ({
    duration: v.duration,
    width: v.videoWidth,
    height: v.videoHeight,
  }));
  expect(media.duration).toBeCloseTo(54, 0);
  expect(media.width).toBe(960);
  expect(media.height).toBe(540);
  await expect(
    panel.getByRole("link", { name: /Editable source package/ }),
  ).toHaveAttribute("href", "/examples/finish-v2/final-source.zip");
  const pdf = await page.request.get(
    "/examples/finish-v2/the-shared-signal-revision-2.pdf",
  );
  expect(pdf.ok()).toBe(true);
  expect((await pdf.body()).subarray(0, 4).toString()).toBe("%PDF");
  await panel
    .getByRole("button", { name: "Add worked finish as Studio drafts" })
    .click();
  await panel
    .getByRole("button", { name: "Add worked finish as Studio drafts" })
    .click();
  await page.reload();
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  const imported = state.records.filter(
    (r: any) => r.exampleImport === "shared-signal-finish-v2",
  );
  expect(imported).toHaveLength(10);
  expect(
    imported.every((r: any) => r.owner === "adult" && r.status === "Draft"),
  ).toBe(true);
  const episodes = imported.filter((r: any) => r.kind === "episodes");
  expect(episodes).toHaveLength(2);
  const feature = episodes.find((r: any) =>
    r.title.startsWith("The Shared Signal"),
  );
  expect(
    imported
      .filter((r: any) => r.kind === "scenes")
      .every((r: any) => r.episode === feature.id),
  ).toBe(true);
  expect(state.profiles.adult.completed).toEqual([]);
  expect(state.profiles.young.completed).toEqual([]);
  expect(state.profiles.adult.evidenceReviews ?? []).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
