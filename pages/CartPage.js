class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator("div li");
    this.checkoutButton = page.locator("text=Checkout");
  }

  async waitForCartToLoad() {
    await this.cartItems.first().waitFor();
    await this.takeScreenshot("cart-page-loaded");
  }

  async isProductVisible(productName) {
    const isVisible = await this.page.locator(`h3:has-text('${productName}')`).isVisible();
    if (isVisible) {
      await this.takeScreenshot(`product-${productName}-visible-in-cart`);
    }
    return isVisible;
  }

  async goToCheckout() {
    await this.checkoutButton.click();
    await this.takeScreenshot("navigating-to-checkout");
  }

  async takeScreenshot(name) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    await this.page.screenshot({ path: `screenshots/cart-${name}-${timestamp}.png` });
  }
}

module.exports = CartPage;
