import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Cart Page Object for SauceDemo.
 *
 * Contains methods for cart actions and verifications.
 */
export class CartPage extends BasePage {
  readonly backpackTitleLink = '[data-test="item-4-title-link"]';
  readonly checkoutButton = '[data-test="checkout"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify the backpack item is visible in the cart.
   */
  async isBackpackVisible(): Promise<boolean> {
    return await this.page.isVisible(this.backpackTitleLink);
  }

  /**
   * Click the checkout button to start the checkout flow.
   */
  async checkout(): Promise<void> {
    await this.click(this.checkoutButton);
  }
}
