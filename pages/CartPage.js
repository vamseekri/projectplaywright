class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator("div li");
    this.checkoutButton = page.locator("text=Checkout");
  }

  async waitForCartToLoad() {
    await this.cartItems.first().waitFor();
  }

  async isProductVisible(productName) {
    return await this.page.locator(`h3:has-text('${productName}')`).isVisible();
  }

  async goToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = CartPage;
