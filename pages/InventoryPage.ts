import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Inventory Page Object for SauceDemo.
 *
 * Contains methods to add items and open the cart from inventory.
 */
export class InventoryPage extends BasePage {
  readonly addBackpackButton = '[data-test="add-to-cart-sauce-labs-backpack"]';
  readonly addBikeLightButton = '[data-test="add-to-cart-sauce-labs-bike-light"]';
  readonly cartLink = '[data-test="shopping-cart-link"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Add the backpack item to the shopping cart.
   */
  async addBackpackToCart(): Promise<void> {
    await this.click(this.addBackpackButton);
  }

  /**
   * Add the bike light item to the shopping cart.
   */
  async addBikeLightToCart(): Promise<void> {
    await this.click(this.addBikeLightButton);
  }

  /**
   * Open the cart page from the inventory page.
   */
  async openCart(): Promise<void> {
    await this.click(this.cartLink);
  }
}
