# 🧪 E-Commerce Test Automation Suite

## Overview

A comprehensive **Page Object Model (POM)** test automation framework for e-commerce testing using Playwright with **Allure Reports** and **automatic screenshot capture**.

```
✅ Tests: 1 scenario (9 steps)
✅ Screenshots: 10+ per run (auto-captured)
✅ Reports: Playwright HTML + Allure Reports
✅ Status: PASSING ✓
```

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run tests
npx playwright test

# 3. View Playwright report
npx playwright show-report

# 4. View Allure report (if Java installed)
allure serve allure-results
```

---

## 📁 Project Structure

```
playwrightproject/
├── pages/                          # Page Object Models
│   ├── LoginPage.js               # Login page object
│   ├── ProductsPage.js            # Products page object
│   ├── CartPage.js                # Cart page object
│   └── CheckoutPage.js            # Checkout page object
│
├── tests/
│   └── testpractise.spec.js       # Main test specification
│
├── screenshots/                   # Auto-captured screenshots (10+)
├── allure-results/                # Allure report data (auto-generated)
├── playwright-report/             # Playwright HTML report (auto-generated)
│
├── playwright.config.js           # Playwright configuration
├── package.json                   # Dependencies
│
├── QUICK_START.md                 # Quick start guide (START HERE!)
├── TEST_DOCUMENTATION.md          # Detailed POM documentation
├── GIT_COMMIT_GUIDE.md           # Git commit examples
├── IMPLEMENTATION_SUMMARY.md      # What was implemented
└── generate-report.ps1           # Report generation helper script
```

---

## 🎯 Key Features

| Feature | Details |
|---------|---------|
| 📄 **Page Object Model** | 4 page objects for Login, Products, Cart, Checkout |
| 📸 **Screenshots** | 10+ auto-captured at each interaction point |
| 📊 **Allure Reports** | Beautiful visual test reports with timelines |
| 📋 **Test Steps** | 9 clear, numbered steps with logging |
| 🔍 **Detailed Logs** | Console output for easy debugging |
| ✅ **Assertions** | Product verification + order confirmation |
| 🎨 **Emoji Indicators** | Visual clarity in console output |
| 📚 **Documentation** | Comprehensive guides & examples |
| 🔧 **Helper Script** | Easy report generation and viewing |

---

## 📸 Test Scenario: E-Commerce Purchase Flow

### 9 Test Steps:

```
✅ STEP 1: Login to the application
   └─ Takes screenshot: login-page-loaded
   └─ Takes screenshot: login-successful

✅ STEP 2: Browse and search for products
   └─ Retrieves product list (3 products)
   └─ Gets product titles

✅ STEP 3: Add product to cart
   └─ Finds "ADIDAS ORIGINAL" product
   └─ Takes screenshot: product-added-to-cart

✅ STEP 4: Navigate to shopping cart
   └─ Clicks cart link
   └─ Takes screenshot: navigating-to-cart

✅ STEP 5: Verify product in cart
   └─ Waits for cart to load
   └─ Verifies product visibility (ASSERTION)
   └─ Takes screenshot: product-visible-in-cart

✅ STEP 6: Proceed to checkout
   └─ Clicks checkout button
   └─ Takes screenshot: navigating-to-checkout

✅ STEP 7: Select shipping country
   └─ Types country prefix "ind"
   └─ Waits for dropdown
   └─ Selects "India" from list
   └─ Takes screenshot: country-selected

✅ STEP 8: Submit order
   └─ Clicks submit button
   └─ Waits for confirmation
   └─ Takes screenshot: order-submitted

✅ STEP 9: Verify order confirmation
   └─ Gets confirmation message
   └─ ASSERTION: "THANKYOU FOR THE ORDER."
```

---

## 📸 Screenshots Captured

**20 total screenshots** (10 per test run):

```
✓ login-login-page-loaded.png
✓ login-login-successful.png
✓ products-product-ADIDAS ORIGINAL-added-to-cart.png
✓ products-navigating-to-cart.png
✓ cart-cart-page-loaded.png
✓ cart-product-ADIDAS ORIGINAL-visible-in-cart.png
✓ cart-navigating-to-checkout.png
✓ checkout-country-input-entered.png
✓ checkout-country-India-selected.png
✓ checkout-order-submitted.png
(+ repeat from second run)
```

View screenshots: `screenshots/` directory

---

## 📊 Reports

### 1. Playwright HTML Report
```bash
npx playwright show-report
```
- Timeline of test execution
- Trace viewer for debugging
- Error context and screenshots
- Full video replay

### 2. Allure Report
```bash
allure serve allure-results
```
- Beautiful visual dashboard
- Test statistics
- Timeline and trends
- Failure analysis

### 3. Console Output
```bash
npx playwright test
```
- Step-by-step execution logs
- Emoji indicators for quick scanning
- Product data + verification results

---

## 🔧 Page Objects

### LoginPage
- `goto()` - Navigate to login
- `login(email, password)` - Complete login flow
- `takeScreenshot(name)` - Capture screenshot

**Locators:**
- Email input: `#userEmail`
- Password input: `#userPassword`
- Login button: `//*[@id='login']`

### ProductsPage
- `addProductToCart(productName)` - Add product
- `goToCart()` - Navigate to cart
- `getProductTitles()` - Get product names
- `takeScreenshot(name)` - Capture screenshot

**Locators:**
- Products: `.card-body`
- Product name: `.card-body b`
- Add to cart: `text= Add To Cart`

### CartPage
- `waitForCartToLoad()` - Wait for cart
- `isProductVisible(productName)` - Verify product
- `goToCheckout()` - Go to checkout
- `takeScreenshot(name)` - Capture screenshot

**Locators:**
- Cart items: `div li`
- Checkout button: `text=Checkout`

### CheckoutPage
- `selectCountry(prefix, name)` - Select country
- `submitOrder()` - Submit order
- `getOrderConfirmation()` - Get confirmation
- `takeScreenshot(name)` - Capture screenshot

**Locators:**
- Country input: `[placeholder*='Country']`
- Dropdown: `.ta-results`
- Submit button: `.action__submit`
- Confirmation: `.hero-primary`

---

## 🎯 Test Data

```javascript
const email = "vamsee50@gmail.com";
const password = "Vamseekrishna@123";
const productName = "ADIDAS ORIGINAL";
const countryPrefix = "ind";
const countryName = "India";
```

---

## ✅ Test Results

```
Running 1 test using 1 worker
[chromium] › tests\testpractise.spec.js
📋 TEST: Complete e-commerce purchase flow

✅ STEP 1-9: All steps passed
🎉 TEST COMPLETED SUCCESSFULLY

1 passed ✓ (15.8s)
```

---

## 🚀 Commands Reference

| Command | Action |
|---------|--------|
| `npx playwright test` | Run tests |
| `npx playwright test --ui` | Run with UI mode |
| `npx playwright test --headed` | Run with visible browser |
| `npx playwright show-report` | View HTML report |
| `allure serve allure-results` | View Allure report |
| `powershell -ExecutionPolicy Bypass -File generate-report.ps1 -Report playwright -Open` | Helper: View Playwright report |
| `powershell -ExecutionPolicy Bypass -File generate-report.ps1 -Report allure -Open` | Helper: View Allure report |
| `powershell -ExecutionPolicy Bypass -File generate-report.ps1 -Report clean` | Helper: Clean all reports |

---

## 📖 Documentation

| File | Purpose |
|------|---------|
| **QUICK_START.md** | 👈 START HERE! Getting started guide |
| **TEST_DOCUMENTATION.md** | Detailed POM documentation |
| **GIT_COMMIT_GUIDE.md** | Git commit message examples |
| **IMPLEMENTATION_SUMMARY.md** | Complete implementation details |
| **README.md** | This file |

---

## 🏗️ Project Architecture

```
Test Execution Flow:
┌─────────────────┐
│  Test Case      │
│ (spec.js)       │
└────────┬────────┘
         ↓
┌─────────────────────────────────┐
│  Page Objects (POM)             │
├─────────────────────────────────┤
│ • LoginPage.js                  │
│ • ProductsPage.js               │
│ • CartPage.js                   │
│ • CheckoutPage.js               │
└────────────┬────────────────────┘
             ↓
┌──────────────────────────────┐
│  Playwright API              │
└───────────┬──────────────────┘
            ↓
┌───────────────────────────────┐
│  Screenshots (Auto-capture)   │
│  Allure Results (Auto-gen)    │
│  HTML Report (Auto-gen)       │
└───────────────────────────────┘
```

---

## 🔄 Workflow

```
1. Developer writes test using page objects
   ↓
2. Playwright executes test in headless browser
   ↓
3. Page objects interact with application
   ↓
4. Screenshots auto-captured at each step
   ↓
5. Allure results auto-generated
   ↓
6. Playwright HTML report auto-generated
   ↓
7. Developer views reports and fails/passes
   ↓
8. Commit changes with clear commit messages
```

---

## 🐛 Troubleshooting

**Tests failing?**
- Check username/password in test file
- Verify internet connection
- Ensure application is accessible
- Run with `--headed` flag to watch execution

**Screenshots not generated?**
- Verify `screenshots/` directory exists
- Check file permissions
- Ensure page object methods are called

**Allure won't generate?**
- Java might not be installed: https://www.oracle.com/java/
- Set `JAVA_HOME` environment variable
- Use Playwright HTML report as alternative

**Tests are slow?**
- Check network latency
- Reduce wait times if needed
- Use `--workers=1` to debug timing

---

## 📚 Resources

- [Playwright Docs](https://playwright.dev)
- [Allure Reports](https://docs.qameta.io/allure/)
- [Page Object Model](https://playwright.dev/docs/pom)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

## 📝 Git Commits

All changes follow conventional commit standards:

```
feat(pages): add page object models
test(e2commerce): add purchase flow test  
feat(screenshots): add screenshot capture
chore(config): add Allure reporting
docs: add comprehensive documentation
```

See `GIT_COMMIT_GUIDE.md` for more examples.

---

## ✨ Implementation Highlights

✅ **Page Object Model** - Maintainable, reusable, scalable
✅ **10+ Screenshots** - Auto-captured at each interaction
✅ **9 Clear Steps** - Well-organized test flow
✅ **Allure Reports** - Beautiful visual dashboards
✅ **Auto-Waits** - Proper synchronization
✅ **Error Handling** - Comprehensive assertions
✅ **Documentation** - 4 detailed guides
✅ **Helper Script** - Easy report generation
✅ **Logging** - Full execution visibility
✅ **Best Practices** - Industry standards

---

## 📊 Test Summary

```
Framework:      Playwright + Page Object Model
Test Cases:     1 (e-commerce flow)
Steps:          9 (login, browse, add, cart, checkout, pay)
Assertions:     2 (product visibility, order confirmation)
Screenshots:    10+ per run
Reports:        Playwright HTML + Allure
Status:         ✅ PASSING
Duration:       ~15 seconds per run
```

---

## 🎉 Ready to Use!

Everything is configured and ready to run. Start with [QUICK_START.md](QUICK_START.md) for the fastest setup.

```bash
npm install && npx playwright test && npx playwright show-report
```

Happy Testing! 🚀
