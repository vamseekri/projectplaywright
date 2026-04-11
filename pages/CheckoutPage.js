class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.countryInput = page.locator("[placeholder*='Country']");
    this.dropdown = page.locator(".ta-results");
    this.submitButton = page.locator(".action__submit");
    this.orderConfirmation = page.locator(".hero-primary");
  }

  async enterCountry(countryPrefix) {
    await this.countryInput.type(countryPrefix, { delay: 100 });
    await this.takeScreenshot("country-input-entered");
  }

  async waitForDropdown() {
    await this.dropdown.waitFor();
  }

  async selectCountryFromDropdown(countryName) {
    const optionsCount = await this.dropdown.locator("button").count();
    for (let i = 0; i < optionsCount; ++i) {
      const text = await this.dropdown.locator("button").nth(i).textContent();
      if (text.trim() === countryName) {
        await this.dropdown.locator("button").nth(i).click();
        await this.takeScreenshot(`country-${countryName}-selected`);
        break;
      }
    }
  }

  async selectCountry(countryPrefix, countryName) {
    await this.enterCountry(countryPrefix);
    await this.waitForDropdown();
    await this.selectCountryFromDropdown(countryName);
  }

  async submitOrder() {
    await this.submitButton.click();
    await this.page.waitForLoadState("networkidle");
    await this.takeScreenshot("order-submitted");
  }

  async getOrderConfirmation() {
    const confirmation = await this.orderConfirmation.textContent();
    return confirmation.trim().toUpperCase();
  }

  async takeScreenshot(name) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    await this.page.screenshot({ path: `screenshots/checkout-${name}-${timestamp}.png` });
  }
}

module.exports = CheckoutPage;
