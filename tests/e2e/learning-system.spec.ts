import { test, expect } from "@playwright/test";

test("daily evidence workflow submits five exercises, reviews actual weakness, scenario gating, shared and weekly work, and resumes", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "My workspace", exact: true }).click();
  await page
    .getByRole("button", { name: "New learning project", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Title / name" })
    .fill("My annotated frame comparison");
  await page
    .getByRole("button", { name: "Save learning project", exact: true })
    .click();
  await page.getByRole("button", { name: "Dashboard", exact: true }).click();
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  const classroom = page.getByRole("region", {
    name: "Daily practical classroom",
  });
  await expect(
    classroom.getByRole("heading", { name: "One independent adult scenario" }),
  ).toBeVisible();
  const names = [
    "Read the strip",
    "Build a steady crossing",
    "Change duration, not drawings",
    "Repair an unexplained jump",
    "Transfer to an original messenger",
    "The notice disappears before it can be read",
    "One dot, two intentions",
    "A readable depot greeting",
  ];
  for (let i = 0; i < names.length; i++) {
    const card = classroom
      .locator("details.prerequisite")
      .filter({ has: page.locator("summary").filter({ hasText: names[i] }) })
      .first();
    await card.locator(":scope > summary").click();
    await expect(
      card.getByText("Model approach — available after submission", {
        exact: true,
      }),
    ).toHaveCount(0);
    await card.getByRole("button", { name: /^Submit .* attempt$/ }).click();
    await expect(card.getByText(/Describe your output/)).toBeVisible();
    await card
      .getByLabel("Output, observation and contribution")
      .fill(
        `I made sample ${i + 1}, annotated the changing gaps between frames and compared the observed result with the original version.`,
      );
    await card
      .getByLabel("Saved workspace evidence")
      .selectOption({ label: "My annotated frame comparison · version 1" });
    await card.getByRole("button", { name: /^Submit .* attempt$/ }).click();
    await expect(
      card.getByText("Model approach — available after submission", {
        exact: true,
      }),
    ).toBeVisible();
    if (i === 0) {
      await card
        .getByText("Evaluate this submitted attempt", { exact: true })
        .click();
      for (let c = 1; c <= 3; c++) {
        await card
          .getByRole("combobox", { name: `Criterion ${c} rating`, exact: true })
          .selectOption(c === 1 ? "0" : "2");
        await card
          .getByLabel(`Criterion ${c} observation`, { exact: true })
          .fill(
            `The frame study includes concrete observation ${c} but needs clearer labels.`,
          );
      }
      await card
        .getByLabel("Reviewer name or household role")
        .fill("Household partner");
      await card.getByRole("button", { name: "Save rubric review" }).click();
      await expect(card.locator(":scope > summary")).toContainText(
        "needs-improvement",
      );
    }
    await card.locator(":scope > summary").click();
  }
  await classroom
    .locator("details.prerequisite")
    .filter({
      has: page
        .locator("summary")
        .filter({ hasText: "Independent repair challenge:" }),
    })
    .first()
    .locator(":scope > summary")
    .click();
  await expect(
    classroom.getByText(/Weakest reviewed criterion:/),
  ).toBeVisible();
  await classroom
    .getByLabel("What will you revise next, and why?", { exact: true })
    .fill("I will fix the frame labels before the next review.");
  await classroom.getByText(/Session timing, checklist and resume/).click();
  await classroom
    .getByLabel("Resume note or unfinished draft")
    .fill("Continue at the corrected frame comparison.");
  await page.reload();
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  await expect(
    classroom.getByRole("textbox", {
      name: "What will you revise next, and why?",
      exact: true,
    }),
  ).toHaveValue("I will fix the frame labels before the next review.");
  const p = await page.evaluate(
    () => JSON.parse(localStorage.getItem("animation-academy-v1")!).profiles,
  );
  expect(
    p.adult.learningSystem.submissions.filter(
      (s: any) => s.kind === "exercise",
    ),
  ).toHaveLength(5);
  expect(
    p.adult.learningSystem.submissions.filter(
      (s: any) => s.kind === "scenario",
    ),
  ).toHaveLength(1);
  expect(p.adult.completed).toEqual([]);
  expect(p.young.learningSystem).toBeUndefined();
});

test("Brain empty history, ten saved mixed attempts, personal mistake search and disabled AI operate on mobile", async ({
  page,
  request,
  baseURL,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const nav = async (name: string) => {
    const toggle = page.getByRole("button", { name: "Open navigation" });
    if (await toggle.isVisible()) await toggle.click();
    await page.getByRole("button", { name, exact: true }).click();
  };
  await nav("Test My Brain");
  await page
    .getByRole("button", { name: "Start ten-question session" })
    .click();
  await expect(
    page.getByText(/No eligible saved learning history/),
  ).toBeVisible();
  await nav("Dashboard");
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  const questions = page.getByRole("region", {
    name: "Daily knowledge practice",
  });
  await questions
    .getByLabel("Your response to question 1", { exact: true })
    .fill("Twenty-four frames at twelve frames per second last two seconds.");
  await questions
    .getByRole("button", { name: "Submit question 1", exact: true })
    .click();
  await nav("Test My Brain");
  await page
    .getByRole("button", { name: "Start ten-question session" })
    .click();
  for (let i = 1; i <= 10; i++) {
    await page
      .getByLabel(`Brain response ${i}`, { exact: true })
      .fill(
        "My memory explanation is connected to the frames and spacing lesson.",
      );
    await page
      .getByRole("button", { name: `Save answer ${i}`, exact: true })
      .click();
    await page.getByText(`Compare model ${i}`, { exact: true }).click();
    await page
      .getByRole("combobox", { name: `Recall check ${i}`, exact: true })
      .selectOption(i === 1 ? "0" : "1");
  }
  await expect(page.getByText(/10\/10 rated · recall 9\/10/)).toBeVisible();
  await nav("Mistake library");
  await page
    .getByText("Record a personal mistake and correction", { exact: true })
    .click();
  for (const key of [
    "problem",
    "cause",
    "detection",
    "correction",
    "before",
    "after",
  ])
    await page
      .getByLabel(key, { exact: true })
      .fill(
        `Personal ${key}: I checked frame spacing against labelled evidence.`,
      );
  await page.getByRole("button", { name: "Save personal mistake" }).click();
  await page.getByLabel("Search mistakes").fill("Personal problem:");
  await expect(
    page.getByText(/Personal mistake: Personal problem:/),
  ).toBeVisible();
  await nav("Optional assistant");
  await page
    .getByLabel("Short teaching or production question")
    .fill("Explain spacing with a tiny offline example.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Ask optional assistant" }).click();
  await expect(page.getByText(/Optional AI is disabled/)).toBeVisible();
  const disabled = await request.post("/api/assistant", {
    headers: { Origin: new URL(baseURL!).origin },
    data: {},
  });
  expect((await disabled.json()).disabled).toBe(true);
  const foreign = await request.post("/api/assistant", {
    headers: { Origin: "https://untrusted.invalid" },
    data: {},
  });
  expect(foreign.status()).toBe(400);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("younger profile has five exercises but no independent scenario or provider request control", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Settings", exact: true }).click();
  await page
    .getByRole("button", { name: /Young creator Explorer track/ })
    .click();
  await page.getByRole("button", { name: "Dashboard", exact: true }).click();
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  const classroom = page.getByRole("region", {
    name: "Daily practical classroom",
  });
  await expect(
    classroom.getByRole("heading", { name: "One independent adult scenario" }),
  ).toHaveCount(0);
  await expect(classroom.locator("details.prerequisite")).toHaveCount(7);
  await page
    .getByRole("button", { name: "Optional assistant", exact: true })
    .click();
  await expect(
    page.getByText(/The younger profile does not call AI/),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Ask optional assistant" }),
  ).toHaveCount(0);
});
