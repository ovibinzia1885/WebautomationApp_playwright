const { test } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { DashboardPage } = require("../pages/DashboardPage");
const { CartPage } = require("../pages/CartPage");
const { CheckoutPage } = require("../pages/CheckoutPage");
const { OrderConfirmationPage } = require("../pages/OrderConfirmationPage");

test("End to End Order Placement Test", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/client");

  // 1 & 2 Login + Verify
  const loginPage = new LoginPage(page);
  await loginPage.login("ovy.bjit@gmail.com", "Pass2026#$");
 

  // 3 Add first product & verify
  const dashboardPage = new DashboardPage(page);
  const productName = await dashboardPage.addFirstProductToCart();
  await dashboardPage.goToCart();

  const cartPage = new CartPage(page);
  await cartPage.verifyProductInCart(productName);
  await cartPage.checkout();

  // 4 Checkout payment
  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.fillPaymentDetails();
  await checkoutPage.selectCountry("Bangladesh");
  await checkoutPage.clickPlaceOrder();
  await page.waitForTimeout(3000);

  //5 Order ID assertion
  const confirmationPage = new OrderConfirmationPage(page);
  await confirmationPage.verifyOrderIdGenerated();
});
