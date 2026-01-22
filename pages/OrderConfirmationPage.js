const { expect } = require("@playwright/test");
const { OrderIdStorage } = require("../utils/orderIdStorage");

class OrderConfirmationPage {
  constructor(page) {
    this.page = page;
    this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
    this.orderStorage = new OrderIdStorage();
  }

  async verifyOrderIdGenerated() {
    const orderText = await this.orderId.textContent();
    expect(orderText).toBeTruthy();
    console.log("Order ID:", orderText);
    
    // Save order ID to file
    this.orderStorage.saveOrderId(orderText);
  }
}

module.exports = { OrderConfirmationPage };
