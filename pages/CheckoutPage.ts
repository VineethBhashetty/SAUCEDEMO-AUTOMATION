import { BasePage } from './BasePage';
import { Page } from '@playwright/test';

/**
 * Checkout Page Object for SauceDemo.
 *
 * Contains methods to fill checkout information and verify the review page.
 */
export class CheckoutPage extends BasePage {
  readonly firstNameInput = '[data-test="firstName"]';
  readonly lastNameInput = '[data-test="lastName"]';
  readonly postalCodeInput = '[data-test="postalCode"]';
  readonly continueButton = '[data-test="continue"]';
  readonly finishButton = '[data-test="finish"]';
  readonly paymentInfoLabel = '[data-test="payment-info-label"]';
  readonly totalLabel = '[data-test="total-label"]';
  readonly itemTitleLink = '[data-test="item-0-title-link"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Type the first name into the checkout form.
   */
  async enterFirstName(firstName: string): Promise<void> {
    await this.fillText(this.firstNameInput, firstName);
  }

  /**
   * Type the last name into the checkout form.
   */
  async enterLastName(lastName: string): Promise<void> {
    await this.fillText(this.lastNameInput, lastName);
  }

  /**
   * Type the postal code into the checkout form.
   */
  async enterPostalCode(postalCode: string): Promise<void> {
    await this.fillText(this.postalCodeInput, postalCode);
  }

  /**
   * Click continue to move to the order overview page.
   */
  async continue(): Promise<void> {
    await this.click(this.continueButton);
  }

  /**
   * Click finish to complete the order.
   */
  async finish(): Promise<void> {
    await this.click(this.finishButton);
  }

  /**
   * Verify payment information is displayed.
   */
  async isPaymentInfoVisible(): Promise<boolean> {
    return await this.page.isVisible(this.paymentInfoLabel);
  }

  /**
   * Verify total amount label is displayed.
   */
  async isTotalVisible(): Promise<boolean> {
    return await this.page.isVisible(this.totalLabel);
  }

  /**
   * Verify the first item title is visible on the review page.
   */
  async isItemVisible(): Promise<boolean> {
    return await this.page.isVisible(this.itemTitleLink);
  }
}
