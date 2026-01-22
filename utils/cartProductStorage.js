const fs = require("fs");
const path = require("path");

class CartProductStorage {
  constructor() {
    this.storageFile = path.join(__dirname, "../cart_products.json");
  }

  /**
   * Save product to cart JSON file
   * @param {string} productName - The product name to save
   */
  saveProductToCart(productName) {
    try {
      let cartProducts = [];
      
      // Read existing products if file exists
      if (fs.existsSync(this.storageFile)) {
        const data = fs.readFileSync(this.storageFile, "utf-8");
        cartProducts = JSON.parse(data);
      }
      
      // Add new product with timestamp
      cartProducts.push({
        productName: productName,
        addedAt: new Date().toISOString(),
      });
      
      // Write to file
      fs.writeFileSync(this.storageFile, JSON.stringify(cartProducts, null, 2));
      console.log(`Product "${productName}" saved to cart_products.json`);
    } catch (error) {
      console.error("Error saving product to cart:", error);
    }
  }

  /**
   * Get all cart products
   * @returns {Array} Array of cart products
   */
  getAllCartProducts() {
    try {
      if (fs.existsSync(this.storageFile)) {
        const data = fs.readFileSync(this.storageFile, "utf-8");
        return JSON.parse(data);
      }
      return [];
    } catch (error) {
      console.error("Error reading cart products:", error);
      return [];
    }
  }

  /**
   * Get total count of products in cart
   * @returns {number} Total product count
   */
  getProductCount() {
    const products = this.getAllCartProducts();
    return products.length;
  }

  /**
   * Save product count to cart JSON file
   * @returns {number} Total product count saved
   */
  saveProductCount() {
    try {
      let cartData = {};
      
      // Read existing data if file exists
      if (fs.existsSync(this.storageFile)) {
        const data = fs.readFileSync(this.storageFile, "utf-8");
        const parsedData = JSON.parse(data);
        
        // If it's an array, convert to object format with products and count
        if (Array.isArray(parsedData)) {
          cartData.products = parsedData;
        } else {
          cartData = parsedData;
        }
      }
      
      // Calculate and add total count
      const productCount = Array.isArray(cartData.products) ? cartData.products.length : 0;
      cartData.totalProducts = productCount;
      cartData.countUpdatedAt = new Date().toISOString();
      
      // Write to file
      fs.writeFileSync(this.storageFile, JSON.stringify(cartData, null, 2));
      console.log(`Total products count: ${productCount} saved to cart_products.json`);
      
      return productCount;
    } catch (error) {
      console.error("Error saving product count:", error);
      return 0;
    }
  }

  /**
   * Clear all cart products
   */
  clearCartProducts() {
    try {
      if (fs.existsSync(this.storageFile)) {
        fs.unlinkSync(this.storageFile);
        console.log("All cart products cleared");
      }
    } catch (error) {
      console.error("Error clearing cart products:", error);
    }
  }
}

module.exports = { CartProductStorage };
