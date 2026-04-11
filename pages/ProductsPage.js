class ProductsPage {
  constructor(page) {
    this.page = page;
    this.products = page.locator(".card-body");
    this.productName = page.locator(".card-body b");
    this.addToCartButtons = page.locator("text= Add To Cart");
    this.cartLink = page.locator("[routerlink*='cart']");
  }

  async waitForProductsToLoad() {
    await this.page.locator(".card-body b").first().waitFor();
  }

  async getProductTitles() {
    return await this.products.locator(".card-body b").allTextContents();
  }

  async getProductCount() {
    return await this.products.count();
  }

  async addProductToCart(productName) {
    const productCount = await this.getProductCount();
    for (let i = 0; i < productCount; ++i) {
      if ((await this.products.nth(i).locator("b").textContent()) === productName) {
        await this.products.nth(i).locator("text= Add To Cart").click();
        await this.takeScreenshot(`product-${productName}-added-to-cart`);
        break;
      }
    }
  }

  async goToCart() {
    await this.cartLink.click();
    await this.takeScreenshot("navigating-to-cart");
  }

  async takeScreenshot(name) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    await this.page.screenshot({ path: `screenshots/products-${name}-${timestamp}.png` });
  }
}

module.exports = ProductsPage;
