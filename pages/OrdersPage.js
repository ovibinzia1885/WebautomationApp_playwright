const { expect } = require("@playwright/test");

class OrdersPage {
  constructor(page) {
    this.page = page;
    this.ordersTab = page.locator("[routerlink*='myorders']");
    this.ordersList = page.locator(".order-id");
    this.ordersTable = page.locator("tbody");
    // Products are usually in a specific column in the orders table
    this.productColumns = page.locator("tbody tr td");
  }

  async navigateToOrdersTab() {
    await this.ordersTab.click();
    await this.page.waitForLoadState("networkidle");
    await this.page.waitForTimeout(2000);
  }

  async verifyProductInOrders(productName) {
    // Get all cells in the table
    const count = await this.productColumns.count();
    let found = false;

    for (let i = 0; i < count; i++) {
      const text = await this.productColumns.nth(i).textContent();
      if (text && text.includes(productName)) {
        found = true;
        console.log(`Found product "${productName}" in cell: ${text}`);
        break;
      }
    }

    expect(found).toBeTruthy();
  }

  async verifyAutomation8ProductInOrders() {
    await this.verifyProductInOrders("Automation 8");
  }
}

module.exports = { OrdersPage };
