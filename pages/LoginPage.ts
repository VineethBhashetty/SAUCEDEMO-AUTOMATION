import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Login Page Object for SauceDemo.
 *
 * This file contains methods that interact with login page elements.
 */
export class LoginPage extends BasePage {
  // Selectors for login page fields and buttons
  readonly usernameInput = '[data-test="username"]';
  readonly passwordInput = '[data-test="password"]';
  readonly loginButton = '[data-test="login-button"]';
  readonly errorMessage = '[data-test="error"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Go to the SauceDemo login page.
   */
  async goto(): Promise<void> {
    await this.navigateTo('https://www.saucedemo.com/');
  }

  /**
   * Type the username into the username field.
   */
  async enterUsername(username: string): Promise<void> {
    await this.fillText(this.usernameInput, username);
  }

  /**
   * Type the password into the password field.
   */
  async enterPassword(password: string): Promise<void> {
    await this.fillText(this.passwordInput, password);
  }

  /**
   * Click the login button to submit the form.
   */
  async clickLogin(): Promise<void> {
    await this.click(this.loginButton);
  }

  /**
   * Perform the full login flow with username and password.
   */
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  /**
   * Return the login page error message text.
   */
  async getErrorMessage(): Promise<string> {
    return await this.getText(this.errorMessage);
  }
}
