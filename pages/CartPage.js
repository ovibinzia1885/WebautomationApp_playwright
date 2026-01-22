const { expect } = require("@playwright/test");

class CartPage {
  constructor(page) {
    this.page = page;
    this.cartProduct = page.locator(".cartSection h3");
    this.cartProducts = page.locator(".cartSection h3");
    this.checkoutBtn = page.locator("text=Checkout");
    this.removeButton = page.locator("button.btn.btn-danger");
    this.emptyCartMessage = page.locator(".emptyCart");
  }

  async verifyProductInCart(expectedProduct) {
    await expect(this.cartProduct).toHaveText(expectedProduct);
  }

  async verifyProductInCartByText(productText) {
    const productLocator = this.page.locator(`.cartSection h3:has-text("${productText}")`);
    await expect(productLocator).toBeVisible();
  }

  async removeProductFromCart() {
    let removeButtonCount = await this.removeButton.count();
    
    // Remove all items one by one
    while (removeButtonCount > 0) {
      // Click the remove button
      await this.removeButton.first().click();
      await this.page.waitForTimeout(1000);
      
      // Update count for next iteration
      removeButtonCount = await this.removeButton.count();
    }
  }

  async verifyCartEmpty() {
    // Check if any products remain
    const productCount = await this.cartProducts.count();
    expect(productCount).toBe(0);
  }

  async checkout() {
    await this.checkoutBtn.click();
  }
}

module.exports = { CartPage };
