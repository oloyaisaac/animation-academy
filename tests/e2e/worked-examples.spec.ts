import { test, expect } from "@playwright/test";
test("worked examples expose native downloads and actually play captioned spoken lip-sync", async ({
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
  await page
    .locator("summary")
    .filter({
      hasText:
        "Worked original visual, animation, audio and editable-source examples",
    })
    .click();
  await expect(
    page.getByRole("link", { name: "Download native Blender bounce project" }),
  ).toHaveAttribute("href", "/examples/first-light-bounce.blend");
  await expect(
    page.getByRole("link", { name: "Download native Krita three-key project" }),
  ).toHaveAttribute("href", "/examples/first-light-keys.kra");
  const video = page.locator('video[src="/examples/spoken-lipsync.mp4"]');
  await video.scrollIntoViewIfNeeded();
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.readyState))
    .toBeGreaterThanOrEqual(1);
  expect(
    await video.evaluate((v: HTMLVideoElement) => v.duration),
  ).toBeGreaterThan(8);
  await video.evaluate(async (v: HTMLVideoElement) => {
    v.muted = true;
    await v.play();
  });
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(0.2);
  expect(await video.locator("track").getAttribute("src")).toBe(
    "/examples/spoken-dialogue.vtt",
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});
