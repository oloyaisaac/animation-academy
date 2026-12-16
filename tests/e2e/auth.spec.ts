import { test, expect } from "@playwright/test";

test("public lessons and local practice are accessible without sign-in and labelled device-only", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("complementary", { name: "Local learning mode" }),
  ).toContainText("not synced or backed up");
  await page.getByRole("button", { name: "Start your first lesson" }).click();
  await expect(
    page.getByRole("region", { name: "Daily knowledge practice" }),
  ).toBeVisible();
  await page.reload();
  await expect(page).not.toHaveURL(/login/);
});

test("Google entry and legacy account pages never require an app password", async ({
  page,
}) => {
  for (const path of [
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
  ]) {
    await page.goto(path);
    await expect(
      page.getByRole("button", { name: "Continue with Google", exact: true }),
    ).toBeVisible();
    await expect(page.locator('input[type="password"]')).toHaveCount(0);
  }
  await page.getByText("Already have an account?", { exact: true }).click();
  const calls: unknown[] = [];
  await page.route("**/api/auth", async (r) => {
    calls.push(r.request().postDataJSON());
    await r.fulfill({
      json: {
        message:
          "If this existing account can receive sign-in links, check its email.",
      },
    });
  });
  await page
    .getByLabel("Email address")
    .fill("controlled@academy-test.invalid");
  await page.getByRole("button", { name: "Email me a sign-in link" }).click();
  await expect(page.getByRole("status")).toContainText("check its email");
  expect(calls[0]).toEqual({
    action: "magiclink",
    email: "controlled@academy-test.invalid",
  });
});

test("Google errors and interrupted requests remain recoverable, never claim sign-in", async ({
  page,
}) => {
  await page.route("**/api/auth", (r) =>
    r.fulfill({
      status: 400,
      json: { error: "Google sign-in is unavailable. Please retry." },
    }),
  );
  await page.goto("/login");
  await page
    .getByRole("button", { name: "Continue with Google", exact: true })
    .click();
  await expect(page.locator("p[role=alert]")).toContainText("unavailable");
  await expect(page).toHaveURL(/login/);
  await page.unroute("**/api/auth");
  await page.route("**/api/auth", (r) => r.abort());
  await page
    .getByRole("button", { name: "Continue with Google", exact: true })
    .click();
  await expect(page.locator("p[role=alert]")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Continue with Google", exact: true }),
  ).toBeEnabled();
});

test("Google button follows server OAuth redirect (mock UI contract, not Google authorization)", async ({
  page,
}) => {
  let action: unknown;
  await page.route("**/api/auth", async (r) => {
    action = r.request().postDataJSON();
    await r.fulfill({
      json: { url: "https://oauth-contract.invalid/authorize" },
    });
  });
  await page.route("https://oauth-contract.invalid/**", (r) =>
    r.fulfill({ body: "Mock provider redirect only" }),
  );
  await page.goto("/login");
  await page
    .getByRole("button", { name: "Continue with Google", exact: true })
    .click();
  await expect(page).toHaveURL("https://oauth-contract.invalid/authorize");
  expect(action).toEqual({ action: "google" });
});

test("cancelled or missing OAuth codes never create a session or follow an external next URL", async ({
  page,
}) => {
  await page.goto(
    "/auth/callback?error=access_denied&next=https://untrusted.invalid",
  );
  await expect(page).toHaveURL(/\/login\?error=signin_failed/);
  await expect(page.locator("p[role=alert]")).toContainText("cancelled");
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
