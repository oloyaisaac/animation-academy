import { test, expect } from "@playwright/test";

test("item due dates, support band, adaptive difficulty and retries persist across reload and remain learner-isolated", async ({
  page,
}) => {
  await page.clock.install({ time: new Date("2026-12-14T10:00:00Z") });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const nav = async (name: string) => {
    const toggle = page.getByRole("button", { name: "Open navigation" });
    if (await toggle.isVisible()) await toggle.click();
    await page.getByRole("button", { name, exact: true }).click();
  };
  const state = () =>
    page.evaluate(
      () => JSON.parse(localStorage.getItem("animation-academy-v1")!).profiles,
    );
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  const practice = page.getByRole("region", {
    name: "Daily knowledge practice",
  });
  await practice
    .getByRole("textbox", { name: "Your response to question 1", exact: true })
    .fill(
      "A frame sequence at twelve frames per second lasts two seconds for twenty-four frames.",
    );
  await practice
    .getByRole("button", { name: "Submit question 1", exact: true })
    .click();
  await nav("Test My Brain");
  await page
    .getByRole("combobox", { name: "Learning support band", exact: true })
    .selectOption("teen");
  await page
    .getByRole("combobox", {
      name: "Starting difficulty for new items",
      exact: true,
    })
    .selectOption("4");
  await page
    .getByRole("button", { name: "Start ten-question session" })
    .click();
  await expect(page.getByText(/Teen support:/).first()).toContainText(
    "Level 4",
  );
  await page
    .getByRole("textbox", { name: "Brain response 1", exact: true })
    .fill(
      "I need to revisit this particular concept and make a clearer original example.",
    );
  await page
    .getByRole("button", { name: "Save answer 1", exact: true })
    .click();
  await page
    .getByRole("combobox", { name: "Recall check 1", exact: true })
    .selectOption("0");
  const first = (await state()).adult.brain;
  expect(first.repetitions).toHaveLength(1);
  const receipt = first.repetitions[0];
  expect(receipt.intervalMinutes).toBe(20);
  expect(receipt.nextDifficulty).toBe(3);
  await page.reload();
  await nav("Test My Brain");
  await expect(
    page.getByRole("combobox", { name: "Learning support band", exact: true }),
  ).toHaveValue("teen");
  await expect(
    page.getByRole("combobox", {
      name: "Starting difficulty for new items",
      exact: true,
    }),
  ).toHaveValue("4");
  await page
    .getByText("Saved item schedule (1 items)", { exact: true })
    .click();
  await expect(page.locator(`time[datetime="${receipt.dueAt}"]`)).toBeVisible();
  await page
    .getByRole("combobox", { name: "Practice mode", exact: true })
    .selectOption("Weak Areas");
  await page
    .getByRole("button", { name: "Start ten-question session" })
    .click();
  await expect(
    page.getByText(/Not due yet: this practice/).first(),
  ).toBeVisible();
  await page.clock.fastForward("00:20:01");
  await page
    .getByRole("button", { name: "Start ten-question session" })
    .click();
  await expect(page.getByText(/Selection: due-retry/).first()).toContainText(
    "Level 3",
  );
  await page
    .getByRole("textbox", { name: "Brain response 1", exact: true })
    .fill(
      "After revisiting the source I can explain this concept with a specific observation.",
    );
  await page
    .getByRole("button", { name: "Save answer 1", exact: true })
    .click();
  await page
    .getByRole("combobox", { name: "Recall check 1", exact: true })
    .selectOption("1");
  const repaired = (await state()).adult.brain;
  expect(repaired.repetitions).toHaveLength(2);
  expect(repaired.repetitions[1].itemKey).toBe(receipt.itemKey);
  expect(repaired.repetitions[1].attempts).toBe(2);
  expect(repaired.repetitions[1].failures).toBe(1);
  expect(repaired.repetitions[1].intervalMinutes).toBe(1080);
  expect(repaired.sessions[0]).toEqual(first.sessions[0]);
  await nav("Settings");
  await page
    .getByRole("button", { name: /Young creator Explorer track/ })
    .click();
  await nav("Test My Brain");
  await expect(
    page.getByRole("combobox", { name: "Learning support band", exact: true }),
  ).toHaveValue("child");
  await expect(
    page.getByRole("combobox", {
      name: "Starting difficulty for new items",
      exact: true,
    }),
  ).toHaveValue("1");
  await expect(
    page.getByText("Saved item schedule (0 items)", { exact: true }),
  ).toBeVisible();
  const final = await state();
  expect(final.young.brain).toBeUndefined();
  expect(final.adult.completed).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});
