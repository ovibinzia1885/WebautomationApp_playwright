const fs = require("fs");
const path = require("path");

class OrderIdStorage {
  constructor() {
    this.storageFile = path.join(__dirname, "../orders.json");
  }

  /**
   * Save order ID to file
   * @param {string} orderId - The order ID to save
   */
  saveOrderId(orderId) {
    try {
      let orders = [];
      
      // Read existing orders if file exists
      if (fs.existsSync(this.storageFile)) {
        const data = fs.readFileSync(this.storageFile, "utf-8");
        orders = JSON.parse(data);
      }
      
      // Add new order with timestamp
      orders.push({
        orderId: orderId,
        timestamp: new Date().toISOString(),
      });
      
      // Write to file
      fs.writeFileSync(this.storageFile, JSON.stringify(orders, null, 2));
      console.log(`Order ID ${orderId} saved successfully`);
    } catch (error) {
      console.error("Error saving order ID:", error);
    }
  }

  /**
   * Get all stored order IDs
   * @returns {Array} Array of stored orders
   */
  getAllOrderIds() {
    try {
      if (fs.existsSync(this.storageFile)) {
        const data = fs.readFileSync(this.storageFile, "utf-8");
        return JSON.parse(data);
      }
      return [];
    } catch (error) {
      console.error("Error reading order IDs:", error);
      return [];
    }
  }

  /**
   * Get the latest order ID
   * @returns {string|null} The latest order ID or null
   */
  getLatestOrderId() {
    const orders = this.getAllOrderIds();
    if (orders.length > 0) {
      return orders[orders.length - 1].orderId;
    }
    return null;
  }

  /**
   * Clear all stored order IDs
   */
  clearOrderIds() {
    try {
      if (fs.existsSync(this.storageFile)) {
        fs.unlinkSync(this.storageFile);
        console.log("All order IDs cleared");
      }
    } catch (error) {
      console.error("Error clearing order IDs:", error);
    }
  }
}

module.exports = { OrderIdStorage };
