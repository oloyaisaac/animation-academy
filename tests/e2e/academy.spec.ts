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
    page.getByText(
      "30 authored lessons are available (24 introductions and 6 foundation workshops).",
    ),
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
  expect(
    await page
      .getByRole("region", { name: "Legacy lesson completion" })
      .getByRole("checkbox")
      .count(),
  ).toBe(3);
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
  for (const checkbox of await page
    .getByRole("region", { name: "Legacy lesson completion" })
    .getByRole("checkbox")
    .all())
    await checkbox.check();
  await page
    .getByPlaceholder("Write at least one specific sentence (20 characters)…")
    .fill("I made the spacing clearer after feedback from my partner.");
  await page.getByRole("button", { name: "Complete this lesson" }).click();
  await expect(
    page.getByRole("heading", { name: "You’ve completed this lesson." }),
  ).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: "My progress", exact: true }).click();
  await expect(page.getByText("1 / 30", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Settings", exact: true }).click();
  await page
    .getByRole("button", { name: /Young creator Explorer track/ })
    .click();
  await page.getByRole("button", { name: "My progress", exact: true }).click();
  await expect(page.getByText("0 / 30", { exact: true })).toBeVisible();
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

test("uploaded original audio and video can play and download locally", async ({
  page,
}) => {
  await page.goto("/");
  // An original, generated one-second PCM audio fixture; no third-party media.
  const sampleRate = 8000;
  const wav = Buffer.alloc(44 + sampleRate * 2);
  wav.write("RIFF");
  wav.writeUInt32LE(wav.length - 8, 4);
  wav.write("WAVE", 8);
  wav.write("fmt ", 12);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(sampleRate, 24);
  wav.writeUInt32LE(sampleRate * 2, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(sampleRate * 2, 40);
  for (let i = 0; i < sampleRate; i++)
    wav.writeInt16LE(
      Math.round(Math.sin((i / sampleRate) * 440 * Math.PI * 2) * 1000),
      44 + i * 2,
    );
  await page.getByRole("button", { name: "Studio", exact: true }).click();
  await page
    .getByRole("button", { name: "Voice & audio", exact: true })
    .click();
  await page.getByRole("button", { name: "New audio asset" }).click();
  await page
    .getByRole("textbox", { name: "Title / name" })
    .fill("Original tone test");
  await page
    .locator("input[type=file]")
    .setInputFiles({ name: "tone.wav", mimeType: "audio/wav", buffer: wav });
  await page.getByRole("button", { name: "Save audio asset" }).click();
  await expect(page.locator("audio")).toBeVisible();
  await page.locator("audio").evaluate(async (el: HTMLAudioElement) => {
    await el.play();
  });
  await expect
    .poll(() =>
      page.locator("audio").evaluate((el: HTMLAudioElement) => el.currentTime),
    )
    .toBeGreaterThan(0);
  const videoBytes = await page.evaluate(async () => {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d")!;
    const stream = canvas.captureStream(12);
    const rec = new MediaRecorder(stream, {
      mimeType: "video/webm;codecs=vp8",
    });
    const parts: BlobPart[] = [];
    rec.ondataavailable = (e) => parts.push(e.data);
    const output = new Promise<number[]>(
      (resolve) =>
        (rec.onstop = async () =>
          resolve(
            Array.from(
              new Uint8Array(
                await new Blob(parts, { type: "video/webm" }).arrayBuffer(),
              ),
            ),
          )),
    );
    rec.start();
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = "#e8eedf";
      ctx.fillRect(0, 0, 64, 64);
      ctx.fillStyle = "#dd774b";
      ctx.fillRect(i * 3, 24, 12, 12);
      await new Promise((r) => setTimeout(r, 85));
    }
    rec.stop();
    stream.getTracks().forEach((t) => t.stop());
    return output;
  });
  await page
    .getByRole("button", { name: "Generated media", exact: true })
    .click();
  await page.getByRole("button", { name: "New media asset" }).click();
  await page
    .getByRole("textbox", { name: "Title / name" })
    .fill("Original moving square");
  await page.locator("input[type=file]").setInputFiles({
    name: "square.webm",
    mimeType: "video/webm",
    buffer: Buffer.from(videoBytes),
  });
  await page.getByRole("button", { name: "Save media asset" }).click();
  await expect(page.locator("video")).toBeVisible();
  await expect
    .poll(() =>
      page.locator("video").evaluate((el: HTMLVideoElement) => el.readyState),
    )
    .toBeGreaterThanOrEqual(2);
  await page.locator("video").evaluate(async (el: HTMLVideoElement) => {
    await el.play();
  });
  await expect
    .poll(() =>
      page.locator("video").evaluate((el: HTMLVideoElement) => el.currentTime),
    )
    .toBeGreaterThan(0);
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download square.webm" }).click();
  expect((await download).suggestedFilename()).toBe("square.webm");
});
