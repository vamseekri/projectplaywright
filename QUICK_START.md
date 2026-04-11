# Quick Start Guide

## 🚀 Getting Started

### 1. Installation
```bash
npm install
```

### 2. Run Tests
```bash
# Run all tests
npx playwright test

# Run with UI mode
npx playwright test --ui

# Run in headed mode (visible browser)
npx playwright test --headed
```

### 3. View Reports

#### Playwright Report (Recommended):
```bash
npx playwright show-report
```

#### Allure Report (requires Java):
```bash
allure serve allure-results
```

#### Using Report Generator Script:
```bash
# View Playwright report
powershell -ExecutionPolicy Bypass -File generate-report.ps1 -Report playwright -Open

# View Allure report
powershell -ExecutionPolicy Bypass -File generate-report.ps1 -Report allure -Open

# View both
powershell -ExecutionPolicy Bypass -File generate-report.ps1 -Report both -Open

# Clean all reports
powershell -ExecutionPolicy Bypass -File generate-report.ps1 -Report clean
```

### 4. Screenshots
Screenshots are automatically captured at each step and saved in `screenshots/` directory.

List all screenshots:
```bash
ls screenshots/
```

---

## 📁 Project Structure

```
pages/
  ├── LoginPage.js       # Login automation
  ├── ProductsPage.js    # Product browsing
  ├── CartPage.js        # Shopping cart
  └── CheckoutPage.js    # Checkout process

tests/
  └── testpractise.spec.js  # Main test file

screenshots/             # Auto-generated test screenshots
allure-results/         # Auto-generated Allure data
playwright-report/      # Auto-generated Playwright HTML

TEST_DOCUMENTATION.md   # Detailed documentation
GIT_COMMIT_GUIDE.md    # Commit message examples
generate-report.ps1    # Report generation helper
```

---

## 🧪 Test Case Overview

**Name:** Complete e-commerce purchase flow

**Steps:**
1. Login with credentials
2. Browse available products
3. Add product to cart
4. Navigate to shopping cart
5. Verify product in cart
6. Proceed to checkout
7. Select shipping country
8. Submit order
9. Verify order confirmation

**Duration:** ~10-11 seconds per run

---

## 📊 Key Features

✅ **Page Object Model** - Maintainable and reusable page objects
✅ **Auto Screenshots** - Captures at each interaction point
✅ **Clear Logging** - Step-by-step test execution logs
✅ **Allure Reports** - Beautiful test report generation
✅ **Playwright Integration** - HTML report generation
✅ **Error Context** - Test failure details and traces

---

## 🔧 Making Changes

### Adding a New Test
1. Create a new test in `tests/` directory
2. Import required page objects
3. Use page object methods
4. Run tests with `npx playwright test`

### Modifying a Page Object
1. Edit the relevant file in `pages/`
2. Update locators if UI changes
3. Add new methods as needed
4. Run tests to verify

### Updating Selectors
If the website changes, update locators in the respective page object:

**Example - LoginPage.js:**
```javascript
this.emailInput = page.locator("#newEmailSelector");
```

---

## 📋 Test Results Example

```
Running 1 test using 1 worker
[chromium] › tests\testpractise.spec.js:7:1 › Complete e-commerce purchase flow
📋 TEST: Complete e-commerce purchase flow

✅ STEP 1: Login to the application
   ✓ Successfully logged in

✅ STEP 2: Browse and search for products
   ✓ Available products: [...]
   ✓ Total products count: 3

✅ STEP 3: Add product to cart
   ✓ Added "ADIDAS ORIGINAL" to cart

✅ STEP 4: Navigate to shopping cart
   ✓ Navigated to cart page

✅ STEP 5: Verify product in cart
   ✓ Product "ADIDAS ORIGINAL" visibility: true

✅ STEP 6: Proceed to checkout
   ✓ Navigated to checkout page

✅ STEP 7: Select shipping country
   ✓ Country "India" selected

✅ STEP 8: Submit order
   ✓ Order submitted successfully

✅ STEP 9: Verify order confirmation
   ✓ Order confirmation message: THANKYOU FOR THE ORDER.

🎉 TEST COMPLETED SUCCESSFULLY
  1 passed (10.7s)
```

---

## 🐛 Troubleshooting

### Tests fail on different environments
- Update email/password in `testpractise.spec.js`
- Verify URL is accessible
- Check if selectors still exist

### Screenshots not being generated
- Ensure `screenshots/` directory exists
- Check file permissions
- Run tests without headless mode: `npx playwright test --headed`

### Allure report won't generate
- Install Java from https://www.oracle.com/java/
- Set `JAVA_HOME` environment variable
- Use Playwright report as alternative

### Tests are slow
- Check internet connection
- Reduce wait times in page objects if needed
- Use `--workers=1` to debug timing issues

---

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Allure Reports](https://docs.qameta.io/allure/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)

---

## ✨ What's Included

✓ Page Object Models for 4 pages
✓ Complete e-commerce test scenario
✓ Automatic screenshot capture (10+ screenshots per run)
✓ Allure reporting configuration
✓ Comprehensive test documentation
✓ Git commit guide with examples
✓ Report generation helper script
✓ This quick start guide

Start testing now! 🚀
