const { test } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { DashboardPage } = require("../pages/DashboardPage");
const { OrdersPage } = require("../pages/OrdersPage");

test("Scenario 1: Verify Automation 8 product in Orders Tab", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/client");

  // Step 1: Login
  const loginPage = new LoginPage(page);
  await loginPage.login("ovy.bjit@gmail.com", "Pass2026#$");
  await page.waitForTimeout(2000);

  // Step 2: Navigate to Orders Tab
  const ordersPage = new OrdersPage(page);
  await ordersPage.navigateToOrdersTab();

  // Step 3: Assert Automation 8 product name is in orders
  await ordersPage.verifyAutomation8ProductInOrders();
  
  console.log("✓ Automation 8 product found in Orders Tab");
});
