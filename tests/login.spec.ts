import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { VALID_CREDENTIALS, INVALID_CREDENTIALS, LOCKED_USER } from '../utils/constants';
import { logger } from '../utils/logger';

test.describe('SauceDemo Login Tests', { tag: '@smoke' }, () => {
  let loginPage: LoginPage;

  // Run before each test in this describe block
  test.beforeEach(async ({ page }) => {
    logger.info('Starting login test - Initializing LoginPage');
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('Valid login with standard user', async ({ page }) => {
    // Log in with valid credentials
    logger.step(1, 'Logging in with valid standard_user credentials');
    await loginPage.login(VALID_CREDENTIALS.username, VALID_CREDENTIALS.password);

    // Wait for the inventory page to load after login
    logger.step(2, 'Verifying user is redirected to inventory page');
    await page.waitForURL('**/inventory.html');
    expect(page.url()).toContain('inventory.html');
    logger.info('✅ Valid login test passed');
  });

  test('Invalid credentials should show error', async () => {
    // Try to log in with invalid credentials
    logger.step(1, 'Attempting login with invalid credentials');
    await loginPage.login(INVALID_CREDENTIALS.username, INVALID_CREDENTIALS.password);

    // Verify the login error is shown
    logger.step(2, 'Verifying error message is displayed');
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Username and password do not match');
    logger.info('✅ Invalid credentials test passed');
  });

  test('Locked user should see locked message', async () => {
    // Try to log in with a locked out user account
    logger.step(1, 'Attempting login with locked_out_user');
    await loginPage.login(LOCKED_USER.username, LOCKED_USER.password);

    // Verify the locked out error message is shown
    logger.step(2, 'Verifying locked user error message');
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('locked out');
    logger.info('✅ Locked user test passed');
  });
});
