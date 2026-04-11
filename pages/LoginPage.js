class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator("#userEmail");
    this.passwordInput = page.locator("#userPassword");
    this.loginButton = page.locator("//*[@id='login']");
  }

  async goto() {
    await this.page.goto("https://rahulshettyacademy.com/client");
    await this.takeScreenshot("login-page-loaded");
  }

  async enterEmail(email) {
    await this.emailInput.type(email);
  }

  async enterPassword(password) {
    await this.passwordInput.type(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async login(email, password) {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLogin();
    await this.page.waitForLoadState("networkidle");
    await this.takeScreenshot("login-successful");
  }

  async takeScreenshot(name) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    await this.page.screenshot({ path: `screenshots/login-${name}-${timestamp}.png` });
  }
}

module.exports = LoginPage;
