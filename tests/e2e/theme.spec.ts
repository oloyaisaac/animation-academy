import { test, expect, type Page } from "@playwright/test";

async function expectDark(page: Page) {
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const colours = await page.evaluate(() => ({
    scheme: getComputedStyle(document.documentElement).colorScheme,
    body: getComputedStyle(document.body).backgroundColor,
  }));
  expect(colours).toEqual({ scheme: "dark", body: "rgb(18, 21, 25)" });
}

test("new users start dark, explicit light persists, and switching back preserves dark", async ({
  page,
}) => {
  await page.goto("/");
  await expectDark(page);
  await expect
    .poll(() =>
      page.evaluate(() => localStorage.getItem("animation-academy-theme")),
    )
    .toBe("dark");
  await page.getByRole("button", { name: "Settings", exact: true }).click();
  await page.getByRole("button", { name: "Light", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(
    page.getByRole("button", { name: "Light", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Settings", exact: true }).click();
  await page.getByRole("button", { name: "Dark", exact: true }).click();
  await expectDark(page);
  await page.reload();
  await expectDark(page);
});

test("legacy implicit light state migrates without losing learner work", async ({
  page,
}) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem("legacy-seeded")) {
      const p = {
        completed: ["day-1"],
        minutes: 17,
        answers: { "day-1": "2 seconds" },
        reflections: { "day-1": "An original saved reflection." },
        dates: ["2026-12-14"],
      };
      localStorage.setItem(
        "animation-academy-v1",
        JSON.stringify({
          records: [],
          profiles: { adult: p, young: { ...p, completed: [] } },
          learner: "adult",
          theme: "light",
        }),
      );
      localStorage.setItem("legacy-seeded", "true");
    }
  });
  await page.goto("/");
  await expectDark(page);
  await page.getByRole("button", { name: "My progress", exact: true }).click();
  await expect(page.getByText("1 / 30", { exact: true })).toBeVisible();
  await expect(page.getByText("17 min", { exact: true })).toBeVisible();
  await page.reload();
  await expectDark(page);
});

test("dark server fallback without JavaScript and blocked/corrupt preference storage", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const noJS = await context.newPage();
  await noJS.goto("http://127.0.0.1:3000");
  await expectDark(noJS);
  await context.close();
  const blocked = await browser.newContext();
  await blocked.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("storage unavailable");
      },
    }),
  );
  const page = await blocked.newPage();
  await page.goto("http://127.0.0.1:3000");
  await expectDark(page);
  await page.getByRole("button", { name: "Settings", exact: true }).click();
  await page.getByRole("button", { name: "Light", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await blocked.close();
});

test("saved preference applies before hydration, with no implicit white loading frame", async ({
  page,
}) => {
  await page.addInitScript(() =>
    localStorage.setItem("animation-academy-theme", "dark"),
  );
  await page.route("**/_next/static/**/*.js", (route) => route.abort());
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expectDark(page);
  // The same blocking head bootstrap honours an intentional light choice without waiting for React.
  await page.unrouteAll();
  await page.addInitScript(() =>
    localStorage.setItem("animation-academy-theme", "light"),
  );
  await page.route("**/_next/static/**/*.js", (route) => route.abort());
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

async function auditSurfaces(page: Page) {
  const bright = await page.evaluate(() =>
    Array.from(document.querySelectorAll("body *"))
      .filter(
        (el) =>
          el instanceof HTMLElement &&
          el.getBoundingClientRect().width > 45 &&
          el.getBoundingClientRect().height > 24 &&
          getComputedStyle(el).visibility !== "hidden",
      )
      .flatMap((el) => {
        const s = getComputedStyle(el);
        const c = s.backgroundColor.match(/[\d.]+/g)?.map(Number);
        if (
          c &&
          c.length >= 3 &&
          (c[3] ?? 1) > 0.8 &&
          Math.min(...c.slice(0, 3)) > 150
        )
          return [`${el.tagName}.${el.className}: ${s.backgroundColor}`];
        return [];
      }),
  );
  expect(bright).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
}
for (const width of [1440, 390])
  test(`dark surface audit across every major Academy/Studio view at ${width}px`, async ({
    page,
  }) => {
    test.setTimeout(120000);
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/");
    await expectDark(page);
    await auditSurfaces(page);
    const openNav = async () => {
      if (width < 761)
        await page.getByRole("button", { name: "Open navigation" }).click();
    };
    for (const name of [
      "Before you start",
      "Learning roadmap",
      "Daily lessons",
      "Resource library",
      "My workspace",
      "Shared workspace",
      "Assessments",
      "My progress",
      "Glossary",
      "Research & tools",
      "Settings",
    ]) {
      await openNav();
      await page
        .getByRole("button", {
          name: name === "Daily lessons" ? /^Daily lessons/ : name,
          exact: name !== "Daily lessons",
        })
        .click();
      await auditSurfaces(page);
    }
    await openNav();
    await page
      .getByRole("button", { name: "Daily lessons", exact: false })
      .first()
      .click();
    await page.getByRole("button", { name: /DAY 01 What makes/ }).click();
    await auditSurfaces(page);
    await page.getByRole("button", { name: "Complete this lesson" }).click();
    await expect(page.locator("p[role=alert]")).toBeVisible();
    await auditSurfaces(page);
    await openNav();
    await page.getByRole("button", { name: "Studio", exact: true }).click();
    if (
      await page
        .getByRole("button", { name: "Close navigation", exact: true })
        .isVisible()
    )
      await page
        .getByRole("button", { name: "Close navigation", exact: true })
        .click();
    await auditSurfaces(page);
    for (const name of [
      "Animation projects",
      "Cartoon series",
      "Character bible",
      "Character references",
      "Episode scripts",
      "Storyboards",
      "AI prompt library",
      "Generated media",
      "Scene manager",
      "Voice & audio",
      "Episode assembly",
      "Production tasks",
      "Quality control",
      "Publishing",
    ]) {
      await openNav();
      await page
        .getByRole("button", {
          name: name === "Daily lessons" ? /^Daily lessons/ : name,
          exact: name !== "Daily lessons",
        })
        .click();
      await auditSurfaces(page);
      const newButton = page.getByRole("button", { name: /^New / });
      if (await newButton.count()) {
        await newButton.first().click();
        await expect(page.getByRole("dialog")).toBeVisible();
        await auditSurfaces(page);
        const input = page
          .getByRole("dialog")
          .locator("input[type=text]")
          .first();
        if (await input.count())
          await expect(input).toHaveCSS("background-color", "rgb(21, 26, 33)");
        await page.keyboard.press("Escape");
      }
    }
    await page.screenshot({
      path: `test-results/dark-studio-${width}.png`,
      fullPage: true,
    });
  });

test("populated Studio details, history, Kanban, notifications and focus states stay readable", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const now = "2026-12-14T12:00:00.000Z";
    const base = {
      project: "project-1",
      episode: "",
      character: "",
      status: "Draft",
      created: now,
      updated: now,
      version: 2,
      history: [
        {
          version: 1,
          saved: now,
          data: { title: "Original approved reference" },
        },
      ],
    };
    const records = [
      {
        ...base,
        id: "project-1",
        kind: "projects",
        title: "Night Garden",
        description: "An original animation project.",
      },
      {
        ...base,
        id: "character-1",
        kind: "characters",
        title: "Nia",
        description: "Original seed courier.",
        consistency: "Keep the oval silhouette and green satchel.",
      },
      {
        ...base,
        id: "prompt-1",
        kind: "prompts",
        title: "Garden lighting",
        prompt: "Original courier in a moonlit garden. Keep the camera locked.",
      },
      {
        ...base,
        id: "task-1",
        kind: "tasks",
        title: "Review shot continuity",
        status: "In progress",
        assignee: "Together",
        due: "2026-12-18",
        pipeline: "Quality review",
        notes: "Compare the reference to each shot.",
      },
      {
        ...base,
        id: "media-1",
        kind: "media",
        title: "Missing browser asset",
        file: {
          id: "missing-theme-test",
          name: "original-reference.png",
          type: "image/png",
          size: 10,
        },
      },
    ];
    const progress = {
      completed: [],
      minutes: 0,
      answers: {},
      reflections: {},
      dates: [],
    };
    localStorage.setItem(
      "animation-academy-v1",
      JSON.stringify({
        records,
        profiles: { adult: progress, young: progress },
        learner: "adult",
        theme: "dark",
      }),
    );
  });
  await page.goto("/");
  await page
    .getByRole("button", { name: "Notifications", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Your creative space" }),
  ).toBeVisible();
  await auditSurfaces(page);
  await page
    .getByRole("button", { name: "Notifications", exact: true })
    .click();
  await page.getByRole("button", { name: "Studio", exact: true }).click();
  await page
    .getByRole("button", { name: "Character bible", exact: true })
    .click();
  await page.getByRole("button", { name: "Nia", exact: true }).click();
  await page.getByText(/Version 1 ·/).click();
  await expect(page.locator(".detail-modal pre")).toBeVisible();
  await auditSurfaces(page);
  await page.keyboard.press("Escape");
  await page
    .getByRole("button", { name: "AI prompt library", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Garden lighting", exact: true })
    .click();
  await page.getByRole("button", { name: "Edit & save revision" }).click();
  const prompt = page.getByRole("textbox", {
    name: "Prompt text",
    exact: true,
  });
  await prompt.focus();
  await expect(prompt).toBeFocused();
  await expect(prompt).toHaveCSS("color", "rgb(238, 240, 244)");
  await expect(prompt).toHaveCSS("background-color", "rgb(21, 26, 33)");
  await expect(prompt).toHaveCSS("outline-style", "solid");
  await auditSurfaces(page);
  await page.screenshot({ path: "test-results/dark-prompt-editor.png" });
  await page.keyboard.press("Escape");
  await page
    .getByRole("button", { name: "Production tasks", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Review shot continuity" }),
  ).toBeVisible();
  await auditSurfaces(page);
  await page.getByRole("button", { name: "Timeline", exact: true }).click();
  await auditSurfaces(page);
  await page
    .getByRole("button", { name: "Generated media", exact: true })
    .click();
  await expect(
    page.getByText("File unavailable in this browser.", { exact: false }),
  ).toBeVisible();
  await auditSurfaces(page);
});

test("missing-page error inherits dark defaults and explicit light preference", async ({
  page,
}) => {
  const response = await page.goto("/missing-theme-test");
  expect(response?.status()).toBe(404);
  await expectDark(page);
  await expect(
    page.getByRole("heading", { name: "We can’t find this frame." }),
  ).toBeVisible();
  await auditSurfaces(page);
  await page.evaluate(() =>
    localStorage.setItem("animation-academy-theme", "light"),
  );
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("link", { name: "Back to the academy" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});
