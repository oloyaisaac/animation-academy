import { test, expect } from "@playwright/test";

test("transcript cases are discoverable inside the course lessons", async ({
  page,
}) => {
  await page.goto("/");
  const entries = [
    {
      day: /DAY 11 Write a controllable/,
      title: "Separate still-image and motion prompts",
      detail: "GPT-4o",
    },
    {
      day: /DAY 15 Direct one/,
      title: "Use draft motion tests and an anchor reference",
      detail: "anchor reference",
    },
    {
      day: /DAY 18 A clear two-character/,
      title: "Add dialogue and lip sync without losing the performance",
      detail: "ElevenLabs",
    },
    {
      day: /DAY 19 Build a 30/,
      title: "Separate music, cut for clarity and design the sound",
      detail: "Fuzz-Puppy",
    },
  ];
  for (const [index, entry] of entries.entries()) {
    await page
      .getByRole("button", { name: "Daily lessons", exact: false })
      .first()
      .click();
    await page.getByRole("button", { name: entry.day }).click();
    const notes = page.getByRole("region", {
      name: "Complete beginner study notes",
    });
    await expect(
      notes.getByRole("link", {
        name: "AI animation transcript case included below",
      }),
    ).toBeVisible();
    const heading = notes.getByRole("heading", {
      name: `Transcript case: ${entry.title}`,
      exact: true,
    });
    await expect(heading).toBeVisible();
    await expect(heading.locator("..")).toContainText(entry.detail);
    if (index === 0) {
      await notes
        .getByRole("link", {
          name: "AI animation transcript case included below",
        })
        .click();
      await expect(page).toHaveURL(/#worked-examples$/);
      await expect(
        notes.getByRole("heading", { name: "Worked poor/improved examples" }),
      ).toBeInViewport();
    }
  }
});
