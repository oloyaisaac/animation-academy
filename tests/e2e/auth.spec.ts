import { test, expect } from "@playwright/test";

test("dark registration and recovery forms use server API and show confirmation (UI contract, not live email)", async ({
  page,
}) => {
  const calls: unknown[] = [];
  await page.route("**/api/auth", async (route) => {
    calls.push(route.request().postDataJSON());
    await route.fulfill({
      json: { message: "Check your email for the secure link." },
    });
  });
  await page.goto("/register");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page
    .getByLabel("Email address")
    .fill("controlled@academy-test.invalid");
  await page
    .getByLabel("Password", { exact: true })
    .fill("original-test-password-2026");
  await page.getByRole("checkbox").check();
  await page
    .getByRole("button", { name: "Create account", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText("Check your email");
  expect(calls[0]).toMatchObject({
    action: "register",
    email: "controlled@academy-test.invalid",
  });
  expect(
    await page.evaluate(() => Object.values(localStorage).join("")),
  ).not.toContain("original-test-password");
  await page.goto("/forgot-password");
  await page
    .getByLabel("Email address")
    .fill("controlled@academy-test.invalid");
  await page.getByRole("button", { name: "Send recovery link" }).click();
  await expect(page.getByRole("status")).toContainText("Check your email");
  expect(calls[1]).toMatchObject({ action: "recover" });
});
test("login failures are clear and interrupted requests never claim sign-in", async ({
  page,
}) => {
  await page.route("**/api/auth", (route) =>
    route.fulfill({
      status: 400,
      json: { error: "Invalid login credentials" },
    }),
  );
  await page.goto("/login");
  await page
    .getByLabel("Email address")
    .fill("controlled@academy-test.invalid");
  await page.getByLabel("Password", { exact: true }).fill("incorrect");
  await page.getByRole("button", { name: "Log in", exact: true }).click();
  await expect(page.locator("form [role=alert]")).toHaveText(
    "Invalid login credentials",
  );
  await expect(page).toHaveURL(/\/login$/);
  await page.unroute("**/api/auth");
  await page.route("**/api/auth", (route) => route.abort());
  await page.getByRole("button", { name: "Log in", exact: true }).click();
  await expect(page.locator("form [role=alert]")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Log in", exact: true }),
  ).toBeEnabled();
});
test("server protects cloud routes/files and rejects cross-origin writes without a session", async ({
  request,
  page,
}) => {
  for (const url of [
    "/api/cloud",
    "/api/curriculum",
    "/api/auth",
    "/api/files?path=someone/private.png",
  ]) {
    const res = await request.get(url);
    expect(res.status()).toBe(401);
    expect(await res.json()).toMatchObject({ error: "UNAUTHENTICATED" });
  }
  const denied = await request.post("/api/auth", {
    headers: { Origin: "https://untrusted.invalid" },
    data: { action: "logout" },
  });
  expect(denied.status()).toBe(400);
  expect(await denied.json()).toMatchObject({
    error: "Invalid request origin",
  });
  await page.goto("/app");
  await expect(page).toHaveURL(/\/login$/);
  await page.goto("/account");
  await expect(page).toHaveURL(/\/login$/);
});
test("password reset page validates new password and renders server failure (UI contract)", async ({
  page,
}) => {
  await page.route("**/api/auth", (r) =>
    r.fulfill({
      status: 401,
      json: { error: "Recovery session expired. Request a new link." },
    }),
  );
  await page.goto("/reset-password");
  await page.getByLabel("New password").fill("replacement-test-password-2026");
  await page.getByRole("button", { name: "Update password" }).click();
  await expect(page.locator("form [role=alert]")).toContainText(
    "Recovery session expired",
  );
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("readiness endpoint requires same-origin authenticated session", async ({
  request,
  baseURL,
}) => {
  const foreign = await request.post("/api/readiness", {
    headers: { Origin: "https://untrusted.invalid" },
    data: {},
  });
  expect(foreign.status()).toBe(400);
  const anonymous = await request.post("/api/readiness", {
    headers: { Origin: new URL(baseURL!).origin },
    data: {},
  });
  expect(anonymous.status()).toBe(401);
  expect(await anonymous.json()).toMatchObject({ error: "UNAUTHENTICATED" });
  expect(anonymous.headers()["set-cookie"] || "").not.toContain(
    "academy-cloud-ready",
  );
});
