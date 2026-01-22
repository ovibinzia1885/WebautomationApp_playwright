class DashboardPage {
  constructor(page) {
    this.page = page;
    this.products = page.locator(".card-body");
    this.cartBtn = page.locator("[routerlink*='cart']");
    this.searchBox = page.getByRole('textbox', { name: 'search' });
    this.viewButton = page.locator("text=View").first();
  }

  async addFirstProductToCart() {
    const productName = await this.products
      .first()
      .locator("b")
      .textContent();

    await this.products.first().locator("text=Add To Cart").click();
    return productName.trim();
  }

  async searchProduct(productName) {
    // Wait for page to fully load
    await this.page.waitForTimeout(2000);
    // Scroll to top to ensure search box is visible
    await this.page.evaluate(() => window.scrollTo(0, 0));
    await this.page.waitForTimeout(1000);
    // Scroll to search box element
    await this.searchBox.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(500);
    // Fill the search box
    await this.searchBox.fill(productName);
    await this.page.waitForTimeout(1000);
    // Press Enter to search
    await this.searchBox.press("Enter");
    await this.page.waitForTimeout(2000);
  }

  async clickViewButton() {
    await this.viewButton.click();
  }

  async addSearchedProductToCart() {
    const productName = await this.products
      .first()
      .locator("b")
      .textContent();
    
    await this.products.first().locator("text=Add To Cart").click();
    return productName.trim();
  }

  async goToCart() {
    await this.cartBtn.click();
  }
}

module.exports = { DashboardPage };
