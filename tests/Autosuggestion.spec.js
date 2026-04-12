const { test, expect } = require("@playwright/test");

test("Verify the autosuggestion in search box", async ({ page }) => {
  await page.goto("https://www.google.com/", { waitUntil: "networkidle" });

  await page.locator("textarea[name='q']").fill("toyota");

  // Wait for suggestions to appear
  await page.waitForSelector("//li[@class='sbct PZPZlf']", { timeout: 10000 });

  // Get all suggestions
  const elements = await page.$$("//li[@class='sbct PZPZlf']");

  // Find and click the "toyota cars" suggestion
  for (let i = 0; i < elements.length; i++) {
    const text = await elements[i].textContent();
    if (text.includes("toyota HILUX")) {
      await page.waitForTimeout(2000);
      await elements[i].click();
      await page.pause();
      break;
    }
  }
});
