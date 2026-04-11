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

  // ============ LOGIN FLOW ============
  console.log("📋 TEST: Complete e-commerce purchase flow");
  console.log("\n✅ STEP 1: Login to the application");
  await loginPage.goto();
  await loginPage.login(email, password);
  console.log("   ✓ Successfully logged in");

  // ============ PRODUCTS FLOW ============
  console.log("\n✅ STEP 2: Browse and search for products");
  await productsPage.waitForProductsToLoad();
  const titles = await productsPage.getProductTitles();
  console.log("   ✓ Available products:", titles);
  
  const productCount = await productsPage.getProductCount();
  console.log("   ✓ Total products count:", productCount);

  console.log("\n✅ STEP 3: Add product to cart");
  await productsPage.addProductToCart(productName);
  console.log(`   ✓ Added "${productName}" to cart`);

  console.log("\n✅ STEP 4: Navigate to shopping cart");
  await productsPage.goToCart();
  console.log("   ✓ Navigated to cart page");

  // ============ CART FLOW ============
  console.log("\n✅ STEP 5: Verify product in cart");
  await cartPage.waitForCartToLoad();
  const isProductInCart = await cartPage.isProductVisible(productName);
  console.log(`   ✓ Product "${productName}" visibility: ${isProductInCart}`);
  expect(isProductInCart).toBeTruthy();

  console.log("\n✅ STEP 6: Proceed to checkout");
  await cartPage.goToCheckout();
  console.log("   ✓ Navigated to checkout page");

  // ============ CHECKOUT FLOW ============
  console.log("\n✅ STEP 7: Select shipping country");
  await checkoutPage.selectCountry(countryPrefix, countryName);
  console.log(`   ✓ Country "${countryName}" selected`);

  console.log("\n✅ STEP 8: Submit order");
  await checkoutPage.submitOrder();
  console.log("   ✓ Order submitted successfully");

  console.log("\n✅ STEP 9: Verify order confirmation");
  const orderConfirmation = await checkoutPage.getOrderConfirmation();
  console.log("   ✓ Order confirmation message:", orderConfirmation);
  expect(orderConfirmation).toBe("THANKYOU FOR THE ORDER.");

  console.log("\n🎉 TEST COMPLETED SUCCESSFULLY");
});
