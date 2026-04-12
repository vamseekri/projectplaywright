const { test, expect } = require("@playwright/test");

test("Verify the dynamiclist", async ({ page }) => {
  await page.goto("https://www.yatra.com");
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(2000);
  await page.goto("https://www.yatra.com");
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(2000);
  const departure = await page.locator("#input-with-icon-adornment").click();
  await departure.clear();
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(2000);
  await departure.pressSequence("new");
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(2000);
  await page
    .locator(".viewpoint")
    .getByRole("listitem")
    .filter({ hasText: "New York(NYC)" })
    .click();
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(2000);
});
