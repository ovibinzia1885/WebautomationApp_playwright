const { expect } = require("@playwright/test");

class LoginPage {
  constructor(page) {
    this.page = page;
    this.email = page.locator("#userEmail");
    this.password = page.locator("#userPassword");
    this.loginBtn = page.locator("#login");
  }

  async login(user, pass) {
    await this.email.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }

  
}

module.exports = { LoginPage };
