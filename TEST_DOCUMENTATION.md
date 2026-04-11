# E-Commerce Test Automation Suite - Page Object Model

## Project Structure

```
├── pages/                    # Page Object Models
│   ├── LoginPage.js         # Login page interactions
│   ├── ProductsPage.js      # Products browsing interactions
│   ├── CartPage.js          # Shopping cart interactions
│   └── CheckoutPage.js      # Checkout and payment interactions
├── tests/
│   └── testpractise.spec.js # Main test specification
├── screenshots/             # Test execution screenshots
├── allure-results/          # Allure test results (auto-generated)
├── playwright-report/       # Playwright HTML report
└── playwright.config.js     # Playwright configuration
```

## Page Object Models

### 1. LoginPage (`pages/LoginPage.js`)
Handles user authentication and login flow.

**Methods:**
- `goto()` - Navigate to login page
- `enterEmail(email)` - Enter email address
- `enterPassword(password)` - Enter password
- `clickLogin()` - Click login button
- `login(email, password)` - Complete login flow with auto-screenshot
- `takeScreenshot(name)` - Capture page screenshot

**Locators:**
- Email input: `#userEmail`
- Password input: `#userPassword`
- Login button: `//*[@id='login']`

---

### 2. ProductsPage (`pages/ProductsPage.js`)
Manages product browsing, search, and cart addition.

**Methods:**
- `waitForProductsToLoad()` - Wait for products to render
- `getProductTitles()` - Fetch all product names
- `getProductCount()` - Get total products count
- `addProductToCart(productName)` - Add specific product to cart
- `goToCart()` - Navigate to shopping cart
- `takeScreenshot(name)` - Capture page screenshot

**Locators:**
- Products container: `.card-body`
- Product titles: `.card-body b`
- Add to cart button: `text= Add To Cart`
- Cart link: `[routerlink*='cart']`

---

### 3. CartPage (`pages/CartPage.js`)
Handles shopping cart operations and verification.

**Methods:**
- `waitForCartToLoad()` - Wait for cart items to load
- `isProductVisible(productName)` - Verify product presence
- `goToCheckout()` - Proceed to checkout
- `takeScreenshot(name)` - Capture page screenshot

**Locators:**
- Cart items: `div li`
- Checkout button: `text=Checkout`

---

### 4. CheckoutPage (`pages/CheckoutPage.js`)
Manages checkout process including country selection and order submission.

**Methods:**
- `enterCountry(countryPrefix)` - Type country name prefix
- `waitForDropdown()` - Wait for country dropdown
- `selectCountryFromDropdown(countryName)` - Select country from list
- `selectCountry(countryPrefix, countryName)` - Complete country selection
- `submitOrder()` - Submit order
- `getOrderConfirmation()` - Retrieve and format confirmation message
- `takeScreenshot(name)` - Capture page screenshot

**Locators:**
- Country input: `[placeholder*='Country']`
- Dropdown: `.ta-results`
- Dropdown options: `.ta-results button`
- Submit button: `.action__submit`
- Confirmation message: `.hero-primary`

---

## Test Execution

### Test Case: "Complete e-commerce purchase flow"

**Test Steps:**
1. ✅ Login to the application
2. ✅ Browse and search for products
3. ✅ Add product to cart
4. ✅ Navigate to shopping cart
5. ✅ Verify product in cart
6. ✅ Proceed to checkout
7. ✅ Select shipping country
8. ✅ Submit order
9. ✅ Verify order confirmation

**Test Data:**
- Email: `vamsee50@gmail.com`
- Password: `Vamseekrishna@123`
- Product: `ADIDAS ORIGINAL`
- Country: `India` (prefix: `ind`)

**Expected Assertion:**
```javascript
expect(orderConfirmation).toBe("THANKYOU FOR THE ORDER.");
```

---

## Screenshots Generated

Screenshots are automatically captured at each key interaction point:

```
screenshots/
├── login-login-page-loaded-[timestamp].png
├── login-login-successful-[timestamp].png
├── products-product-ADIDAS ORIGINAL-added-to-cart-[timestamp].png
├── products-navigating-to-cart-[timestamp].png
├── cart-cart-page-loaded-[timestamp].png
├── cart-product-ADIDAS ORIGINAL-visible-in-cart-[timestamp].png
├── cart-navigating-to-checkout-[timestamp].png
├── checkout-country-input-entered-[timestamp].png
├── checkout-country-India-selected-[timestamp].png
└── checkout-order-submitted-[timestamp].png
```

---

## Running Tests

### Run all tests:
```bash
npx playwright test
```

### Run tests with UI mode:
```bash
npx playwright test --ui
```

### Run specific test file:
```bash
npx playwright test tests/testpractise.spec.js
```

### Run tests in headed mode (visible browser):
```bash
npx playwright test --headed
```

---

## Viewing Reports

### View Playwright HTML Report:
```bash
npx playwright show-report
```

### View Allure Report:
```bash
allure serve allure-results
```

> **Note:** Allure requires Java to be installed. If Java is not available, use the Playwright HTML report instead.

---

## Configuration Files

**`playwright.config.js`** - Main configuration file
- Test directory: `./tests`
- Reporters: `['html', 'allure-playwright']`
- Trace: `on-first-retry`
- Retries: 0 (production: 2)

**`package.json`** - Dependencies
- `@playwright/test`
- `allure-playwright`

---

## Best Practices

1. **Page Object Pattern:** Each page has its own class for maintainability
2. **Descriptive Methods:** Method names clearly indicate what they do
3. **Auto-screenshots:** Screenshots captured at key points for debugging
4. **Clear Logging:** Console logs provide test execution flow visibility
5. **Reusable Methods:** Don't repeat locators; encapsulate in page objects
6. **Test Data Separation:** Test data defined at test level, not hardcoded in page objects

---

## Troubleshooting

### Test Fails on Environment Change
- Update credentials in test file
- Verify selectors still match the application
- Check if base URL needs updating

### Screenshots Not Generated
- Verify `screenshots/` directory exists
- Check file permissions
- Ensure page object methods are called

### Allure Report Generation Fails
- Install Java: https://www.oracle.com/java/
- Set JAVA_HOME environment variable
- Use Playwright HTML report as alternative

---

## Future Enhancements

- [ ] Add multiple test scenarios
- [ ] Implement data-driven testing
- [ ] Add visual regression testing
- [ ] Create test fixtures for common setup
- [ ] Add performance benchmarks
- [ ] Implement API testing alongside UI tests

---

## Author Notes

This test suite follows industry best practices for Playwright testing with Page Object Model pattern. All tests are maintainable, scalable, and well-documented.
