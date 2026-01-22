const { test } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { SearchFilterPage } = require("../pages/SearchFilterPage");

test("Scenario 2: Search items by price range and take screenshot", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/client");

  // Step 1: Login
  const loginPage = new LoginPage(page);
  await loginPage.login("ovy.bjit@gmail.com", "Pass2026#$");
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(3000);
  
  // Debug: Take screenshot after login
  await page.screenshot({ path: "resources/after_login.png" });

  // Step 2: Initialize SearchFilterPage
  const searchFilterPage = new SearchFilterPage(page);

  // Step 3: Search items by price range (200 to 300)
  await searchFilterPage.searchByPriceRange(200, 300);

  // Step 4: Get product count and names after filtering
  const productCount = await searchFilterPage.getVisibleProductsCount();
  const productNames = await searchFilterPage.getVisibleProductNames();
  
  console.log(`✓ Found ${productCount} products in the range`);
  console.log(`✓ Products: ${productNames.join(", ")}`);

  // Step 5: Take screenshot and save to resources folder
  await searchFilterPage.takeScreenshot("search_results_range_200_300");
  
  console.log("✓ Screenshot saved to resources/search_results_range_200_300.png");
});
