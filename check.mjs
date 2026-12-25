import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
try {
  for (const width of [1440, 390, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto("http://127.0.0.1:3000", { waitUntil: "networkidle" });
    console.log(
      width,
      await page.title(),
      await page.evaluate(() => document.body.scrollWidth),
    );
    assert.equal(await page.locator("article").count(), 7);
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    if (width < 500) await page.locator("nav button").click();
    await page.locator('nav a[href="#projects"]').click();
    await page.locator("summary").nth(1).click();
    await page.getByText("Show SGPA").click();
    await page.getByText("Show CGPA").waitFor();
    assert.equal(
      (await page.request.get("http://127.0.0.1:3000/Resume.pdf")).status(),
      200,
    );
    await page.close();
  }
} finally {
  await browser.close();
}

