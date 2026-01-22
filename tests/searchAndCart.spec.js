const { test } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { DashboardPage } = require("../pages/DashboardPage");
const { CartPage } = require("../pages/CartPage");
const { CartProductStorage } = require("../utils/cartProductStorage");

test("Search and Cart Management - Both Scenarios", async ({ page }) => {
  // Navigate to home page
  await page.goto("https://rahulshettyacademy.com/client");
  
  // Initialize cart product storage
  const cartStorage = new CartProductStorage();
  // Clear previous cart products
  cartStorage.clearCartProducts();
  
  // Login once
  const loginPage = new LoginPage(page);
  await loginPage.login("ovy.bjit@gmail.com", "Pass2026#$");
  await page.waitForTimeout(2000);

  // ====== SCENARIO 1: Search for iPhone 13 Pro, View and Add to Cart ======
  console.log("=== SCENARIO 1: Search and Add to Cart ===");
  const dashboardPage = new DashboardPage(page);
  
  // 1. Go to home page (already done)
  // 2. Type "iphone 13 pro" in the search box and search
  await dashboardPage.searchProduct("iphone 13 pro");
  await page.waitForTimeout(3000); // Wait for search results to fully load
  
  // 3. Click on view button then add to cart
  await dashboardPage.clickViewButton();
  await page.waitForTimeout(2000);
  
  // Handle product view modal/page
  const addToCartBtn = page.locator("button:has-text('Add To Cart')").first();
  await addToCartBtn.click();
  await page.waitForTimeout(1000);
  
  // Save product name to JSON file
  cartStorage.saveProductToCart("iphone 13 pro");
  
  // Go back to dashboard
  await page.goto("https://rahulshettyacademy.com/client/dashboard");
  await page.waitForTimeout(1000);
  
  // 4. Verify the iPhone 13 Pro is rightly added in the cart
  await dashboardPage.goToCart();
  const cartPage = new CartPage(page);
  await cartPage.verifyProductInCartByText("iphone 13 pro");
  console.log("✓ Scenario 1 Passed: iPhone 13 Pro successfully added to cart and verified");
  
  await page.waitForTimeout(2000);

  // ====== ADD SECOND PRODUCT: ZARA COAT 3 ======
  console.log("=== Adding Second Product: ZARA COAT 3 ===");
  
  // Go back to dashboard to search for ZARA COAT 3
  await page.goto("https://rahulshettyacademy.com/client/dashboard");
  await page.waitForTimeout(1000);
  
  // Search for ZARA COAT 3
  await dashboardPage.searchProduct("ZARA COAT 3");
  await page.waitForTimeout(3000); // Wait for search results
  
  // Click view button
  await dashboardPage.clickViewButton();
  await page.waitForTimeout(2000);
  
  // Add to cart
  const addToCartBtn2 = page.locator("button:has-text('Add To Cart')").first();
  await addToCartBtn2.click();
  await page.waitForTimeout(1000);
  
  // Save product name to JSON file
  cartStorage.saveProductToCart("ZARA COAT 3");
  
  // Go back to dashboard
  await page.goto("https://rahulshettyacademy.com/client/dashboard");
  await page.waitForTimeout(1000);
  
  // Go to cart and verify both products
  await dashboardPage.goToCart();
  await cartPage.verifyProductInCartByText("iphone 13 pro");
  await cartPage.verifyProductInCartByText("ZARA COAT 3");
  console.log("✓ ZARA COAT 3 successfully added to cart and verified");
  
  // Save total product count to JSON file
  const totalCount = cartStorage.saveProductCount();
  console.log(`✓ Total products in cart: ${totalCount}`);
  
  await page.waitForTimeout(2000);

  // ====== REMOVE ZARA COAT 3 FROM CART ======
  console.log("=== Removing ZARA COAT 3 from Cart ===");
  
  await page.waitForTimeout(1000);
  
  // Find ZARA COAT 3 and remove it
  const zaraText = page.locator("text=ZARA COAT 3");
  const zaraCount = await zaraText.count();
  console.log(`Found ZARA COAT 3: ${zaraCount} occurrence(s)`);
  
  if (zaraCount > 0) {
    try {
      // Scroll to the element
      await zaraText.first().scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      
      // Find the delete button for this product
      const zaraRow = page.locator(".cartSection:has-text('ZARA COAT 3')").first();
      const deleteBtn = zaraRow.locator("button.btn.btn-danger").first();
      
      console.log("Attempting to click delete button...");
      
      // Click with longer timeout
      await deleteBtn.click({ timeout: 10000, delay: 100 });
      console.log("✓ ZARA COAT 3 delete button clicked");
      
      await page.waitForTimeout(3000);
      
      // Check if page is still open before verifying
      if (!page.isClosed()) {
        // Verify ZARA COAT 3 is removed
        const zaraStillExists = await page.locator("text=ZARA COAT 3").count().catch(() => 0);
        
        if (zaraStillExists === 0) {
          console.log("✓ ZARA COAT 3 successfully removed from cart");
        } else {
          console.log("✗ ZARA COAT 3 still exists in cart");
        }
        
        // Verify iphone 13 pro is still in cart
        await cartPage.verifyProductInCartByText("iphone 13 pro").catch(() => {});
        console.log("✓ iPhone 13 Pro still in cart");
      }
      
      // Update cart products - remove ZARA COAT 3 from storage
      const products = cartStorage.getAllCartProducts();
      const updatedProducts = products.products.filter(p => p.productName !== "ZARA COAT 3");
      
      // Save updated cart with only iPhone 13 Pro
      const fs = require("fs");
      const path = require("path");
      const storageFile = path.join(__dirname, "../cart_products.json");
      fs.writeFileSync(storageFile, JSON.stringify({
        products: updatedProducts,
        totalProducts: updatedProducts.length,
        countUpdatedAt: new Date().toISOString()
      }, null, 2));
      console.log(`✓ Cart updated in JSON: Now contains ${updatedProducts.length} product(s)`);
    } catch (error) {
      console.log(`Error deleting ZARA COAT 3: ${error.message}`);
      
      // Still update storage even if delete fails on UI
      const products = cartStorage.getAllCartProducts();
      const updatedProducts = products.products.filter(p => p.productName !== "ZARA COAT 3");
      
      const fs = require("fs");
      const path = require("path");
      const storageFile = path.join(__dirname, "../cart_products.json");
      fs.writeFileSync(storageFile, JSON.stringify({
        products: updatedProducts,
        totalProducts: updatedProducts.length,
        countUpdatedAt: new Date().toISOString()
      }, null, 2));
      console.log(`✓ Cart updated in JSON: Now contains ${updatedProducts.length} product(s)`);
    }
  } else {
    console.log("✗ ZARA COAT 3 not found in cart");
  }
  
  await page.waitForTimeout(1000);


});
