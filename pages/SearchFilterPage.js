const { expect } = require("@playwright/test");

class SearchFilterPage {
  constructor(page) {
    this.page = page;
    // Use more specific locators with parent context to avoid strict mode
    this.minPriceInput = page.locator('input[name="minPrice"]').nth(1);
    this.maxPriceInput = page.locator('input[name="maxPrice"]').nth(1);
    this.products = page.locator(".card-body");
  }

  async setMinPrice(minValue) {
    await this.minPriceInput.fill(minValue.toString());
    await this.page.waitForTimeout(800);
  }

  async setMaxPrice(maxValue) {
    await this.maxPriceInput.fill(maxValue.toString());
    await this.page.waitForTimeout(800);
  }

  async searchByPriceRange(minPrice, maxPrice) {
    // Set minimum price
    await this.setMinPrice(minPrice);
    // Set maximum price
    await this.setMaxPrice(maxPrice);
    // Click outside to trigger search
    await this.page.click("body");
    // Wait for filtering to complete
    await this.page.waitForTimeout(2000);
  }

  async takeScreenshot(fileName) {
    const screenshotPath = `resources/${fileName}.png`;
    await this.page.screenshot({ path: screenshotPath });
  }

  async getVisibleProductsCount() {
    const products = await this.products.count();
    return products;
  }

  async getVisibleProductNames() {
    const productNames = [];
    const count = await this.products.count();

    for (let i = 0; i < count; i++) {
      const name = await this.products.nth(i).locator("b").textContent();
      productNames.push(name.trim());
    }

    return productNames;
  }
}

module.exports = { SearchFilterPage };
