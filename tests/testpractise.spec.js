const { test, expect } = require("@playwright/test");

test("test", async ({ page }) => {
  const products = page.locator(".card-body");
  const productName = "ADIDAS ORIGINAL";
  await page.goto("https://rahulshettyacademy.com/client");
  await page.locator("#userEmail").type("vamsee50@gmail.com");
  await page.locator("#userPassword").type("Vamseekrishna@123");
  await page.waitForLoadState("networkidle");
  await page.locator("//*[@id='login']").click();
  await page.waitForLoadState("networkidle");
  await page.locator(".card-body b").first().waitFor();
  const titles = await products.locator(".card-body b").allTextContents();
  console.log(titles);
  const productCount = await products.count();
  console.log(productCount);
  for (let i = 0; i < productCount; ++i) {
    if ((await products.nth(i).locator("b").textContent()) === productName ) {
      await products.nth(i).locator("text= Add To Cart").click();
      break;
    }
  }
  await page.locator("[routerlink*='cart']").click();
  await page.locator("div li").first().waitFor();
  const bool = await page.locator("h3:has-text('ADIDAS ORIGINAL')").isVisible();
  console.log(bool);
  expect(bool).toBeTruthy();
  await page.locator("text=Checkout").click();
  await page.locator("[placeholder*='Country']").type("ind", { delay: 100 });
  const dropdown = page.locator(".ta-results");
  await dropdown.waitFor();
  const optionsCount = await dropdown.locator("button").count();  
  for (let i = 0; i < optionsCount; ++i) {
    const text = await dropdown.locator("button").nth(i).textContent(); 
    if (text.trim() === "India") {
      await dropdown.locator("button").nth(i).click();
      break;
    } 
  }
  await page.locator(".action__submit").click();
  const orderConfirmation = await page.locator(".hero-primary").textContent();
  console.log(orderConfirmation);
  expect(orderConfirmation).toBe("THANKYOU FOR THE ORDER."); 

});
