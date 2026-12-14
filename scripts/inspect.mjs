import { chromium as playwright } from "@playwright/test";
import chromium from "@sparticuz/chromium";
const browser = await playwright.launch({
  executablePath: await chromium.executablePath(),
  args: chromium.args,
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1050 } });
page.on("console", (m) => console.log("console", m.type(), m.text()));
page.on("pageerror", (e) => console.log("ERROR", e.message));
page.on("requestfailed", (r) => console.log("FAILED", r.url(), r.failure()));
await page.goto("http://127.0.0.1:3001");
await page.waitForTimeout(1500);
await page.waitForTimeout(1000);
console.log("headings", await page.getByRole("heading").allTextContents());
await page.screenshot({ path: "docs/dashboard-check.png", fullPage: true });
await browser.close();
