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
  }

  async getOrderConfirmation() {
    const confirmation = await this.orderConfirmation.textContent();
    return confirmation.trim().toUpperCase();
  }
}

module.exports = CheckoutPage;
