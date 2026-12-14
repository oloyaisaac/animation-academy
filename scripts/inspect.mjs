import { chromium as playwright } from "@playwright/test";
import chromium from "@sparticuz/chromium";
import { chromiumLibraries } from "./browser-setup.mjs";
const browser = await playwright.launch({
  executablePath: await chromium.executablePath(),
  args: chromium.args,
  headless: true,
  env: { ...process.env, LD_LIBRARY_PATH: chromiumLibraries() },
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1050 } });
page.on("console", (m) => console.log("console", m.type(), m.text()));
page.on("pageerror", (e) => console.log("ERROR", e.message));
page.on("requestfailed", (r) => console.log("FAILED", r.url(), r.failure()));
await page.goto("http://127.0.0.1:3000");
await page.waitForTimeout(1500);
await page.waitForTimeout(1000);
console.log("headings", await page.getByRole("heading").allTextContents());
await page.screenshot({ path: "docs/dashboard-check.png", fullPage: true });
await browser.close();
