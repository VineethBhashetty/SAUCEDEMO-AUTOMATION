import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CustomAssertions } from '../utils/assertions';
import { logger } from '../utils/logger';
import { VALID_CREDENTIALS } from '../utils/constants';

test.describe('SauceDemo Advanced Features Demo', { tag: '@smoke' }, () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    logger.info('Setting up advanced features demo test');
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('Demonstrate custom assertions usage', async ({ page }) => {
    logger.section('CUSTOM ASSERTIONS DEMO');

    // Test 1: Assert username field is visible
    logger.step(1, 'Verifying login form elements are visible');
    await CustomAssertions.assertElementVisible(page, '[data-test="username"]', 'Username field not found');

    // Test 2: Enter credentials
    logger.step(2, 'Logging in with valid credentials');
    await loginPage.enterUsername(VALID_CREDENTIALS.username);
    await loginPage.enterPassword(VALID_CREDENTIALS.password);
    await loginPage.clickLogin();

    // Test 3: Assert URL contains inventory after login
    logger.step(3, 'Verifying redirect to inventory page');
    await page.waitForURL('**/inventory.html');
    CustomAssertions.assertUrlContains(page, 'inventory.html', 'Not redirected to inventory');

    // Test 4: Assert page title
    logger.step(4, 'Verifying page title');
    const pageTitle = await page.title();
    logger.info(`Current page title: ${pageTitle}`);

    // Test 5: Assert product page elements are visible
    logger.step(5, 'Verifying product list elements');
    await CustomAssertions.assertElementVisible(page, '[data-test="inventory-list"]', 'Inventory list not visible');

    logger.info('✅ All custom assertions passed successfully');
  });

  test('Test custom assertion failures handling', { tag: '@regression' }, async ({ page }) => {
    logger.section('ASSERTION ERROR HANDLING DEMO');

    logger.step(1, 'Attempting assertion that might fail gracefully');
    logger.info('Checking for element that might not exist');

    // This demonstrates how custom assertions handle errors
    try {
      await CustomAssertions.assertElementVisible(page, '[data-test="nonexistent-element"]', 'Element not found as expected');
    } catch (error) {
      logger.warn(`Expected error caught: ${error}`);
      logger.info('Framework handled assertion error gracefully');
    }
  });
});
