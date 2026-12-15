import { test, expect } from "@playwright/test";
test("dialogue workbench saves manual cues and three unapproved original profile records", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const open = async () => {
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page
      .getByRole("button", { name: "Daily lessons", exact: false })
      .first()
      .click();
    await page.getByRole("button", { name: /DAY 18 A clear two/ }).click();
  };
  await open();
  const bench = page.getByRole("region", {
    name: "Dialogue and mouth timing workbench",
  });
  for (const name of ["Tavi", "Oto", "Pip"])
    await bench
      .getByRole("button", {
        name: `Create voice profile draft: ${name}`,
        exact: true,
      })
      .click();
  await bench
    .getByRole("combobox", { name: "Mouth chart shape" })
    .selectOption("Closed M/B/P");
  await expect(bench.getByRole("img")).toHaveAttribute(
    "aria-label",
    "Schematic mouth: Closed M/B/P",
  );
  await bench
    .getByRole("textbox", {
      name: "Cue rows: frame | speaker | shape | listening note",
      exact: true,
    })
    .fill(
      "6 | Tavi | Closed M/B/P | Actual closure observation\n12 | Oto | Rest | Listening reaction",
    );
  await bench.getByRole("button", { name: "Save dialogue cue sheet" }).click();
  await page.reload();
  await open();
  await expect(
    bench.getByRole("textbox", {
      name: "Cue rows: frame | speaker | shape | listening note",
      exact: true,
    }),
  ).toHaveValue(/Actual closure observation/);
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("animation-academy-v1")!),
  );
  expect(
    state.records.filter((r: { teachingVoice?: string }) => r.teachingVoice),
  ).toHaveLength(3);
  expect(
    state.records.filter(
      (r: { dialogueCueSheet?: boolean }) => r.dialogueCueSheet,
    ),
  ).toHaveLength(1);
  expect(
    state.records.every((r: { status: string }) => r.status === "Draft"),
  ).toBe(true);
  expect(state.profiles.adult.completed).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBe(true);
});
