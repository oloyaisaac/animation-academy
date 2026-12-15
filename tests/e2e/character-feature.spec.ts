import { test, expect } from "@playwright/test";
test("character sheets, motion, synthetic voices, native rig and feature gaps remain accessible on mobile without awarding progress", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const open = async (day: string) => {
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page
      .getByRole("button", { name: "Daily lessons", exact: false })
      .first()
      .click();
    await page
      .getByRole("button", { name: new RegExp("DAY " + day + " ") })
      .click();
  };
  const region = () =>
    page.getByRole("region", { name: "Complete original worked cases" });
  await open("07");
  let article = region()
    .locator("article")
    .filter({
      has: page.getByRole("heading", {
        name: "Mira and Pip: complete model, expression and acting bibles",
        exact: true,
      }),
    });
  await article
    .locator("summary")
    .filter({ hasText: "Actual worked files and frame demonstrations:" })
    .click();
  await article
    .locator("summary")
    .filter({ hasText: "mira turnaround sheet" })
    .click();
  await expect(
    article.getByRole("img", { name: "mira turnaround sheet", exact: true }),
  ).toBeVisible();
  await open("13");
  article = region()
    .locator("article")
    .filter({
      has: page.getByRole("heading", {
        name: "Twenty original variants and controlled image/temporal repairs",
        exact: true,
      }),
    });
  await article
    .locator("summary")
    .filter({ hasText: "Actual worked files and frame demonstrations:" })
    .click();
  await expect(
    article
      .locator("summary")
      .filter({ hasText: /^Mira identity variant \d+$/ }),
  ).toHaveCount(20);
  await article
    .locator("summary")
    .filter({
      hasText: "Actual ten-role original asset pack and authored visual QA",
    })
    .click();
  await expect(
    article.getByRole("link", {
      name: "Download original ten-role character/environment pack",
    }),
  ).toHaveAttribute("href", "/examples/asset-pack/original-ten-role-pack.zip");
  await open("15");
  article = region()
    .locator("article")
    .filter({
      has: page.getByRole("heading", {
        name: "Frame-addressable movement atlas, five emotions and original cartoon comedy",
        exact: true,
      }),
    });
  await article
    .locator("summary")
    .filter({ hasText: "Actual worked files and frame demonstrations:" })
    .click();
  await article
    .locator("summary")
    .filter({ hasText: "Five emotions in one original character" })
    .click();
  let media = article.locator(
    'video[aria-label="Five emotions in one original character"]',
  );
  await media.evaluate(async (e: HTMLVideoElement) => {
    e.muted = true;
    await e.play();
  });
  await expect
    .poll(() => media.evaluate((e: HTMLVideoElement) => e.currentTime))
    .toBeGreaterThan(0.2);
  await expect
    .poll(() => media.evaluate((e: HTMLVideoElement) => e.duration))
    .toBe(15);
  await open("18");
  article = region()
    .locator("article")
    .filter({
      has: page.getByRole("heading", {
        name: "Three original character voices: profiles, recordings and honest performance limits",
        exact: true,
      }),
    });
  await article
    .locator("summary")
    .filter({ hasText: "Actual worked files and frame demonstrations:" })
    .click();
  await article
    .locator("summary")
    .filter({ hasText: "neri original synthetic voice sample" })
    .click();
  const audio = article.locator(
    'audio[aria-label="neri original synthetic voice sample"]',
  );
  await audio.evaluate(async (e: HTMLAudioElement) => {
    e.muted = true;
    await e.play();
  });
  await expect
    .poll(() => audio.evaluate((e: HTMLAudioElement) => e.currentTime))
    .toBeGreaterThan(0.2);
  await open("22");
  article = region()
    .locator("article")
    .filter({
      has: page.getByRole("heading", {
        name: "Native Blender lamp and actual two-bone deformation test",
        exact: true,
      }),
    });
  await article
    .locator("summary")
    .filter({ hasText: "Actual worked files and frame demonstrations:" })
    .click();
  await article
    .locator("summary")
    .filter({ hasText: "Editable native Blender lamp/two-bone rig" })
    .click();
  await expect(
    article.getByRole("link", {
      name: "Download Editable native Blender lamp/two-bone rig",
    }),
  ).toHaveAttribute("href", "/examples/rig-lab/lamp-two-bone.blend");
  await open("21");
  article = region()
    .locator("article")
    .filter({
      has: page.getByRole("heading", {
        name: "The Shared Signal: worked feature development and execution package",
        exact: true,
      }),
    });
  await article
    .locator("summary")
    .filter({ hasText: "Complete32scene outline and screenplay status" })
    .click();
  await expect(
    article.getByText(
      /Full scene dialogue\/action pages outside the representative sequence are NOT written/,
    ),
  ).toBeVisible();
  await article
    .getByRole("textbox")
    .fill(
      "The public rehearsal fails because Mira makes every station wait for her own inspection. I would retain that caused failure and test the route-card geography before writing the next screenplay pages.",
    );
  await article.getByRole("button", { name: /Save case analysis:/ }).click();
  await page.reload();
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  expect(
    state.records.filter(
      (r: any) => r.workedCase === "shared-signal-development",
    ),
  ).toHaveLength(1);
  expect(state.profiles.adult.completed).toEqual([]);
  expect(state.profiles.young.completed).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
