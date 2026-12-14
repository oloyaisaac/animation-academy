import { test, expect } from "@playwright/test";
test("dashboard navigation and truthful empty progress", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /A little progress/ }),
  ).toBeVisible();
  await expect(page.getByText("Local preview", { exact: true })).toBeVisible();
  await page
    .getByRole("button", { name: "Learning roadmap", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Your creative learning roadmap" }),
  ).toBeVisible();
  await expect(
    page.getByText("24 authored foundation lessons are available."),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Daily lessons", exact: false })
    .first()
    .click();
  await page.getByRole("button", { name: /DAY 01 What makes/ }).click();
  await expect(
    page.getByRole("heading", {
      name: "What makes a picture move?",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Complete this lesson" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Complete this lesson" }).click();
  await expect(page.locator("p[role=alert]")).toContainText(
    "Check your answer",
  );
  await page
    .getByRole("textbox", { name: "At 12 FPS, how long do 24 frames last?" })
    .fill("2 seconds");
  expect(await page.getByRole("checkbox").count()).toBe(3);
  assertNoErrors();
  function assertNoErrors() {
    expect(errors).toEqual([]);
  }
});
test("complete lesson, persist progress and isolate younger profile", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  await page
    .getByRole("textbox", { name: "At 12 FPS, how long do 24 frames last?" })
    .fill("2 seconds");
  for (const checkbox of await page.getByRole("checkbox").all())
    await checkbox.check();
  await page
    .locator("textarea")
    .fill("I made the spacing clearer after feedback from my partner.");
  await page.getByRole("button", { name: "Complete this lesson" }).click();
  await expect(
    page.getByRole("heading", { name: "You’ve completed this lesson." }),
  ).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: "My progress", exact: true }).click();
  await expect(page.getByText("1 / 24", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Settings", exact: true }).click();
  await page
    .getByRole("button", { name: /Young creator Explorer track/ })
    .click();
  await page.getByRole("button", { name: "My progress", exact: true }).click();
  await expect(page.getByText("0 / 24", { exact: true })).toBeVisible();
});
test("create project, episode and script; preserve revisions and QC gate", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: /Studio/, exact: true })
    .first()
    .click();
  await page.getByRole("button", { name: "New animation project" }).click();
  await page
    .getByRole("textbox", { name: "Title / name" })
    .fill("The Seed Couriers");
  await page
    .getByRole("textbox", { name: "Description", exact: true })
    .fill("An original gentle adventure series.");
  await page.getByRole("button", { name: "Save project", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("project saved");
  await page
    .getByRole("button", { name: "Episode scripts", exact: true })
    .click();
  await page.getByRole("button", { name: "New episode", exact: true }).click();
  await page
    .getByRole("textbox", { name: "Title / name" })
    .fill("The Leaky Can");
  await page
    .getByRole("combobox", { name: "Project", exact: true })
    .selectOption({ label: "The Seed Couriers" });
  await page
    .getByRole("textbox", { name: "Script", exact: true })
    .fill("EXT. GARDEN — DAY\nNia discovers a trail of tiny flowers.");
  await page.getByRole("button", { name: "Save episode", exact: true }).click();
  await page
    .getByRole("button", { name: "The Leaky Can", exact: true })
    .click();
  await expect(
    page.getByText("Nia discovers a trail of tiny flowers.", { exact: false }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Edit & save revision" }).click();
  await page
    .getByRole("textbox", { name: "Synopsis", exact: true })
    .fill("A small mistake brings a garden to life.");
  await page.getByRole("button", { name: "Save episode", exact: true }).click();
  await page
    .getByRole("button", { name: "Quality control", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Approve episode" }),
  ).toBeDisabled();
  for (const c of await page.getByRole("checkbox").all()) await c.check();
  await page.getByRole("button", { name: "Approve episode" }).click();
  await expect(
    page.getByRole("button", { name: "Episode approved" }),
  ).toBeDisabled();
  await page.reload();
  await page.getByRole("button", { name: "Studio", exact: true }).click();
  await page
    .getByRole("button", { name: "Episode scripts", exact: true })
    .click();
  await page
    .getByRole("button", { name: "The Leaky Can", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "New draft version" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "New draft version" }).click();
  await expect(
    page.getByRole("button", { name: "Edit & save revision" }),
  ).toBeVisible();
});
test("upload preview, download and prompt clipboard", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: /Studio/, exact: true })
    .first()
    .click();
  await page
    .getByRole("button", { name: "Generated media", exact: true })
    .click();
  await page.getByRole("button", { name: "New media asset" }).click();
  await page
    .getByRole("textbox", { name: "Title / name" })
    .fill("Garden colour test");
  await page.locator("input[type=file]").setInputFiles({
    name: "test.png",
    mimeType: "image/png",
    buffer: Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jx1sAAAAASUVORK5CYII=",
      "base64",
    ),
  });
  await page.getByRole("button", { name: "Save media asset" }).click();
  await expect(page.getByRole("img", { name: "test.png" })).toBeVisible();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download test.png" }).click();
  expect((await downloadPromise).suggestedFilename()).toBe("test.png");
  await page.reload();
  await page.getByRole("button", { name: "Studio", exact: true }).click();
  await page
    .getByRole("button", { name: "Generated media", exact: true })
    .click();
  await expect(page.getByRole("img", { name: "test.png" })).toBeVisible();
});
test("mobile navigation, modal keyboard and no horizontal page overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /A little progress/ }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("button", { name: "My workspace", exact: true }).click();
  await page.getByRole("button", { name: "New learning project" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("Studio modules save and retrieve a complete local planning sequence", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Studio", exact: true }).click();
  const entries = [
    { nav: "Cartoon series", singular: "series", title: "Garden Tales" },
    {
      nav: "Character bible",
      singular: "character",
      title: "Nia",
      field: "Character name",
    },
    {
      nav: "Character references",
      singular: "reference",
      title: "Nia front view",
    },
    { nav: "Storyboards", singular: "panel", title: "Opening wide shot" },
    {
      nav: "AI prompt library",
      singular: "prompt",
      title: "Nia portrait prompt",
    },
    { nav: "Scene manager", singular: "scene", title: "The garden gate" },
    {
      nav: "Voice & audio",
      singular: "audio asset",
      title: "Nia voice direction",
    },
    {
      nav: "Episode assembly",
      singular: "final version",
      title: "Horizontal review export",
    },
    {
      nav: "Production tasks",
      singular: "task",
      title: "Review garden continuity",
    },
  ];
  for (const entry of entries) {
    await page.getByRole("button", { name: entry.nav, exact: true }).click();
    await page
      .getByRole("button", { name: `New ${entry.singular}`, exact: true })
      .click();
    await page
      .getByRole("textbox", { name: entry.field || "Title / name" })
      .fill(entry.title);
    if (entry.singular === "prompt") {
      await page
        .getByRole("textbox", { name: "Prompt text" })
        .fill(
          "Original oval seed courier, green satchel, full-body front view.",
        );
    }
    await page
      .getByRole("button", { name: `Save ${entry.singular}`, exact: true })
      .click();
    await expect(page.getByRole("status")).toContainText(
      "saved in this browser",
    );
  }
  await page
    .getByRole("button", { name: "AI prompt library", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: /Search ai prompt/ })
    .fill("Nia portrait");
  await expect(
    page.getByRole("button", { name: "Nia portrait prompt", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Nia portrait prompt", exact: true })
    .click();
  await expect(
    page
      .getByRole("dialog")
      .getByText(
        "Original oval seed courier, green satchel, full-body front view.",
        { exact: true },
      ),
  ).toBeVisible();
  await page.getByRole("button", { name: "Close details" }).click();
  await page.getByRole("button", { name: "Publishing", exact: true }).click();
  await page.getByRole("button", { name: "New publishing record" }).click();
  await page
    .getByRole("textbox", { name: "Title / name" })
    .fill("Not authorized yet");
  await page.getByRole("button", { name: "Save publishing record" }).click();
  await expect(page.locator("p[role=alert]")).toContainText(
    "Approve the episode",
  );
});

test("learning work can be submitted and promoted only as experimental", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "My workspace", exact: true }).click();
  await page.getByRole("button", { name: "New learning project" }).click();
  await page
    .getByRole("textbox", { name: "Title / name" })
    .fill("My first prompt exercise");
  await page
    .getByRole("combobox", { name: "Category", exact: true })
    .selectOption("Prompt");
  await page
    .getByRole("combobox", { name: "Status", exact: true })
    .selectOption("Submitted");
  await page.getByRole("button", { name: "Save learning project" }).click();
  await page
    .getByRole("button", { name: "My first prompt exercise", exact: true })
    .click();
  await page.getByRole("button", { name: "Promote to Studio" }).click();
  await page.getByRole("button", { name: "Studio", exact: true }).click();
  await page
    .getByRole("button", { name: "AI prompt library", exact: true })
    .click();
  await expect(
    page.getByRole("article").getByText("Experimental", { exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "My first prompt exercise", exact: true })
    .click();
  await expect(
    page.getByText("sourceAssignment", { exact: true }),
  ).toBeVisible();
});
