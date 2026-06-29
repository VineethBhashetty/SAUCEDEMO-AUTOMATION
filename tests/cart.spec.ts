import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { VALID_CREDENTIALS } from '../utils/constants';
import { wait } from '../utils/helpers';
import { logger } from '../utils/logger';

test.describe('SauceDemo Cart Tests', { tag: '@regression' }, () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  // This runs before each test to make sure we start from the login page.
  test.beforeEach(async ({ page }) => {
    logger.info('Setting up cart test - Initializing page objects');
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    await loginPage.goto();
    logger.step(1, 'Logging in with valid credentials');
    await loginPage.login(VALID_CREDENTIALS.username, VALID_CREDENTIALS.password);
    await page.waitForURL('**/inventory.html');
    logger.info('Setup complete - Ready for cart operations');
  });

  test('Add backpack to cart and verify in cart', async () => {
    // Add an item to the cart from the inventory page
    logger.step(1, 'Adding backpack to shopping cart');
    await inventoryPage.addBackpackToCart();
    await wait(2000);

    // Open the cart page to verify the item
    logger.step(2, 'Opening shopping cart page');
    await inventoryPage.openCart();
    await wait(2000);

    // Verify the backpack is visible in the cart
    logger.step(3, 'Verifying backpack is visible in cart');
    expect(await cartPage.isBackpackVisible()).toBeTruthy();
    logger.info('✅ Cart add item test passed');
  });
});
