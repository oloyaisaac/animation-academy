import { defineConfig } from "@playwright/test";
import chromium from "@sparticuz/chromium";
import { chromiumLibraries } from "./scripts/browser-setup.mjs";
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60000,
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3000",
    headless: true,
    launchOptions: {
      executablePath: await chromium.executablePath(),
      args: chromium.args.filter(
        (a) =>
          !a.includes("disable-web-security") &&
          !a.includes("allow-running-insecure-content"),
      ),
      env: { ...process.env, LD_LIBRARY_PATH: chromiumLibraries() },
    },
  },
  workers: 1,
  reporter: "list",
});
