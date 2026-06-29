import { BasePage } from './BasePage';
import { Page } from '@playwright/test';

/**
 * Confirmation Page Object for SauceDemo.
 *
 * Contains methods used after completing the checkout flow.
 */
export class ConfirmationPage extends BasePage {
  readonly completeHeader = '[data-test="complete-header"]';
  readonly backToProductsButton = '[data-test="back-to-products"]';
  readonly productsTitle = '[data-test="title"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify the order complete header is visible on the confirmation page.
   */
  async isCompleteHeaderVisible(): Promise<boolean> {
    return await this.page.isVisible(this.completeHeader);
  }

  /**
   * Click the button to return to the products page.
   */
  async backToProducts(): Promise<void> {
    await this.click(this.backToProductsButton);
  }

  /**
   * Verify that the products page title is visible.
   */
  async isProductsTitleVisible(): Promise<boolean> {
    return await this.page.isVisible(this.productsTitle);
  }
}
