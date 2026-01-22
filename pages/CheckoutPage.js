class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.cardNumber = page.locator("input[type='text']").first();
    this.expiryMonth = page.locator("select").first();
    this.expiryYear = page.locator("select").nth(1);
    this.cvv = page.locator("input[type='text']").nth(1);
    this.nameOnCard = page.locator("input[type='text']").nth(2);

    // Dynamic country dropdown
    this.countryInput = page.locator("[placeholder='Select Country']");
    this.countryResults = page.locator(".ta-results button");

    this.placeOrderBtn = page.locator("text=Place Order");
  }

  async fillPaymentDetails() {
    await this.cardNumber.fill("4111 1111 1111 1111");
    await this.expiryMonth.selectOption("12");
    await this.expiryYear.selectOption("25");
    await this.cvv.fill("123");
    await this.nameOnCard.fill("Nazmul Hoque Ovy");
  }

  async selectCountry(countryName) {
    await this.countryInput.type(countryName, { delay: 100 });
    
    // Wait for dropdown results to appear
    await this.countryResults.first().waitFor({ state: "visible" });

    const resultsCount = await this.countryResults.count();
    for (let i = 0; i < resultsCount; i++) {
      const text = await this.countryResults.nth(i).textContent();
      if (text.trim() === countryName) {
        await this.countryResults.nth(i).click();
        await this.page.waitForTimeout(500); // Wait after selection
        break;
      }
    }
  }

  async clickPlaceOrder() {
    await this.placeOrderBtn.click();
  }
}

module.exports = { CheckoutPage };

