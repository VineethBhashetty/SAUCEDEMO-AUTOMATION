import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ConfirmationPage } from '../pages/ConfirmationPage';
import { VALID_CREDENTIALS } from '../utils/constants';
import { wait } from '../utils/helpers';
import { logger } from '../utils/logger';

test.describe('SauceDemo Checkout Flow', { tag: '@smoke' }, () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;
  let confirmationPage: ConfirmationPage;

  test.beforeEach(async ({ page }) => {
    // Create page object instances for each page used in tests
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    confirmationPage = new ConfirmationPage(page);

    // Open the login page and perform a valid login before each test
    await loginPage.goto();
    await loginPage.login(VALID_CREDENTIALS.username, VALID_CREDENTIALS.password);
    await page.waitForURL('**/inventory.html');
  });

  test('Buy bike light and complete checkout', async () => {
    logger.section('CHECKOUT FLOW EXECUTION');
    // Add the bike light product to cart from inventory page
    logger.step(1, 'Adding bike light to shopping cart');
    await inventoryPage.addBikeLightToCart();
    await wait(2000);

    // Open the shopping cart page
    logger.step(2, 'Opening shopping cart page');
    await inventoryPage.openCart();
    await wait(2000);

    // Start checkout from cart page
    logger.step(3, 'Starting checkout process');
    await cartPage.checkout();
    await wait(2000);

    // Fill in checkout contact information
    logger.step(4, 'Entering checkout contact information');
    await checkoutPage.enterFirstName('Vinee');
    await wait(2000);
    await checkoutPage.enterLastName('bhas');
    await wait(2000);
    await checkoutPage.enterPostalCode('267');
    await wait(2000);

    // Continue to order summary page
    logger.step(5, 'Proceeding to order summary');
    await checkoutPage.continue();
    await wait(2000);

    // Verify checkout review page shows the payment info, total, and item
    logger.step(6, 'Verifying order summary details');
    expect(await checkoutPage.isPaymentInfoVisible()).toBeTruthy();
    expect(await checkoutPage.isTotalVisible()).toBeTruthy();
    expect(await checkoutPage.isItemVisible()).toBeTruthy();
    logger.info('Order summary verified');
    await wait(2000);

    // Complete the order and verify completion page
    logger.step(7, 'Completing the order');
    await checkoutPage.finish();
    await wait(2000);
    expect(await confirmationPage.isCompleteHeaderVisible()).toBeTruthy();
    logger.info('Order completed successfully');

    // Go back to products page and verify the products title
    logger.step(8, 'Returning to products page');
    await confirmationPage.backToProducts();
    await wait(2000);
    expect(await confirmationPage.isProductsTitleVisible()).toBeTruthy();
    logger.info('✅ Complete checkout flow test passed');
  });
});