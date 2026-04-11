const { test, expect } = require("@playwright/test");
const LoginPage = require("../pages/LoginPage");
const ProductsPage = require("../pages/ProductsPage");
const CartPage = require("../pages/CartPage");
const CheckoutPage = require("../pages/CheckoutPage");

test("Complete e-commerce purchase flow", async ({ page }) => {
  // Initialize page objects
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // Test data
  const email = "vamsee50@gmail.com";
  const password = "Vamseekrishna@123";
  const productName = "ADIDAS ORIGINAL";
  const countryPrefix = "ind";
  const countryName = "India";

  // Login flow
  await loginPage.goto();
  await loginPage.login(email, password);

  // Products flow
  await productsPage.waitForProductsToLoad();
  const titles = await productsPage.getProductTitles();
  console.log(titles);
  const productCount = await productsPage.getProductCount();
  console.log(productCount);
  await productsPage.addProductToCart(productName);
  await productsPage.goToCart();

  // Cart flow
  await cartPage.waitForCartToLoad();
  const isProductInCart = await cartPage.isProductVisible(productName);
  console.log(isProductInCart);
  expect(isProductInCart).toBeTruthy();
  await cartPage.goToCheckout();

  // Checkout flow
  await checkoutPage.selectCountry(countryPrefix, countryName);
  await checkoutPage.submitOrder();
  const orderConfirmation = await checkoutPage.getOrderConfirmation();
  console.log(orderConfirmation);
  expect(orderConfirmation).toBe("THANKYOU FOR THE ORDER.");
});
