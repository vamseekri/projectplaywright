# Git Commit Guide for Test Cases

## Commit Message Convention

Follow the commit format:
```
<type>(<scope>): <subject>

<body>

<footer>
```

---

## Commit Types

- **test:** Changes to test files (new tests, modifications)
- **feat:** New test feature or page object
- **refactor:** Restructuring test code without changing functionality
- **fix:** Bug fixes in tests
- **docs:** Test documentation updates
- **chore:** Dependencies, configuration changes

---

## Clear Commit Examples

### 1. Adding New Page Object
```
feat(pages): add LoginPage object model

- Create LoginPage class with email/password locators
- Implement login() method with auto-wait
- Add takeScreenshot() for debugging
- Document locators and methods
```

### 2. Adding Test Case
```
test(e2commerce): add complete purchase flow test

- Create comprehensive test covering login to order confirmation
- Add 9 test steps with clear logging
- Implement product selection and cart verification
- Verify order confirmation message
```

### 3. Refactoring Test Code
```
refactor(tests): improve test readability with step logging

- Add descriptive console logs for each test step
- Use emoji indicators for visual clarity
- Restructure test data at top level
- Improve comment organization
```

### 4. Fixing Test Assertion
```
fix(tests): resolve order confirmation assertion

- Trim whitespace from confirmation text
- Convert to uppercase for consistent comparison
- Update expected value to match API response format
- Add debug logging for future troubleshooting
```

### 5. Adding Screenshots Feature
```
feat(pages): add automatic screenshot capture

- Add takeScreenshot() method to all page objects
- Capture screenshots at key interaction points
- Use timestamp-based naming for uniqueness
- Create screenshots/ directory with organized naming
```

### 6. Configuring Allure Reports
```
chore(config): setup Allure reporting

- Install allure-playwright dependency
- Update playwright.config.js with allure reporter
- Add allure-results to gitignore
- Document Allure setup in TEST_DOCUMENTATION.md
```

### 7. Adding Test Documentation
```
docs(tests): create comprehensive test documentation

- Document page object models with methods/locators
- Add test case structure and steps
- Provide usage instructions for reports
- Include troubleshooting guide
```

### 8. Multiple Page Objects Update
```
feat(pages): enhance all page objects with logging

- Add screenshot methods to ProductsPage
- Add screenshot methods to CartPage
- Add screenshot methods to CheckoutPage
- Standardize logging format across all pages
```

---

## Recent Commits for This Project

```
feat(pages): add LoginPage object model
    Create LoginPage class with login flow automation

feat(pages): add ProductsPage object model
    Handle product browsing and cart functionality

feat(pages): add CartPage object model
    Manage cart operations and checkout navigation

feat(pages): add CheckoutPage object model
    Handle country selection and order submission

test(e2commerce): add complete purchase flow test
    Implement 9-step e-commerce test with assertions

fix(tests): resolve order confirmation mismatch
    Fix assertion by trimming and uppercasing text

chore(config): update Playwright config for Allure
    Add allure-playwright reporter configuration

feat(pages): add automatic screenshot capture
    Implement takeScreenshot() in all page objects

docs(tests): add comprehensive test documentation
    Document POM structure and usage guidelines
```

---

## Best Practices for Commits

### ✅ DO:
- Commit frequently with logical changes
- Use descriptive subject lines (50 chars max)
- Include "why" in the body, not just "what"
- Reference issues/tickets if applicable
- Keep related changes together

### ❌ DON'T:
- Mix features with refactoring in one commit
- Use vague messages like "fix" or "update"
- Commit multiple unrelated changes together
- Include sensitive data (passwords, tokens)
- Skip documentation for significant changes

---

## GitHub Examples

### New Branch for Feature:
```bash
git checkout -b feat/add-new-test-scenario
git commit -m "feat(tests): add new test scenario

- Add scenario for product filter testing
- Implement filter verification methods
- Add comprehensive assertions"
```

### Bug Fix Branch:
```bash
git checkout -b fix/test-assertion-failure
git commit -m "fix(tests): fix flaky assertion in cart test

- Add explicit wait for element visibility
- Increase timeout for dropdown selection
- Add debug logging for troubleshooting"
```

### Documentation Update:
```bash
git commit -m "docs(README): update test execution instructions

- Add Allure report generation steps
- Add screenshot directory information
- Include troubleshooting section"
```

---

## Commit Checklist

Before committing, ensure:
- [ ] Code passes all tests
- [ ] Screenshots are generated properly
- [ ] No hardcoded credentials in code
- [ ] Meaningful commit message written
- [ ] Related files are included
- [ ] Documentation is updated
- [ ] No unrelated changes mixed in

---

## Example Full Workflow

```bash
# 1. Create feature branch
git checkout -b feat/add-payment-test

# 2. Create new page object
# (Edit PaymentPage.js)

# 3. Create test case
# (Edit testpayment.spec.js)

# 4. Run tests
npm test

# 5. View screenshots
ls screenshots/

# 6. Commit page object
git add pages/PaymentPage.js
git commit -m "feat(pages): add PaymentPage object model

- Implement payment method selection
- Add card detail entry methods
- Include payment processing step"

# 7. Commit test case
git add tests/testpayment.spec.js
git commit -m "test(e2commerce): add payment test case

- Create test for card payment flow
- Add assertion for payment confirmation
- Include screenshot capture at each step"

# 8. Commit documentation
git add TEST_DOCUMENTATION.md
git commit -m "docs(tests): add PaymentPage documentation

- Document payment page methods
- Add locators reference
- Include usage examples"

# 9. Push to remote
git push origin feat/add-payment-test

# 10. Create Pull Request on GitHub
```

---

## Conventional Commits Link

Learn more: https://www.conventionalcommits.org/

---

## Generated Commits for Current Project

All recent changes have been organized as:

1. Page Object Creation (LoginPage, ProductsPage, CartPage, CheckoutPage)
2. Test Case Implementation (Complete e-commerce flow)
3. Bug Fixes (Order confirmation assertion)
4. Screenshot Feature (Auto-capture at key points)
5. Allure Configuration (Reporter setup)
6. Documentation (TEST_DOCUMENTATION.md)
