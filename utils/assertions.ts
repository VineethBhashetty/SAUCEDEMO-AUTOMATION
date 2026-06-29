/**
 * Custom Assertions
 * Provides reusable assertion helpers for common test checks
 */

import { expect, Page } from '@playwright/test';

export class CustomAssertions {
  /**
   * Verify an element is visible on the page
   */
  static async assertElementVisible(page: Page, selector: string, message?: string): Promise<void> {
    try {
      await expect(page.locator(selector)).toBeVisible();
    } catch (error) {
      throw new Error(message || `Element ${selector} is not visible`);
    }
  }

  /**
   * Verify an element is hidden on the page
   */
  static async assertElementHidden(page: Page, selector: string, message?: string): Promise<void> {
    try {
      await expect(page.locator(selector)).toBeHidden();
    } catch (error) {
      throw new Error(message || `Element ${selector} is not hidden`);
    }
  }

  /**
   * Verify page URL contains a specific text
   */
  static assertUrlContains(page: Page, urlText: string, message?: string): void {
    try {
      expect(page.url()).toContain(urlText);
    } catch (error) {
      throw new Error(message || `URL does not contain ${urlText}`);
    }
  }

  /**
   * Verify an element contains specific text
   */
  static async assertElementContainsText(
    page: Page,
    selector: string,
    text: string,
    message?: string
  ): Promise<void> {
    try {
      await expect(page.locator(selector)).toContainText(text);
    } catch (error) {
      throw new Error(message || `Element ${selector} does not contain text "${text}"`);
    }
  }

  /**
   * Verify page title matches expected text
   */
  static async assertPageTitle(page: Page, title: string, message?: string): Promise<void> {
    try {
      await expect(page).toHaveTitle(title);
    } catch (error) {
      throw new Error(message || `Page title does not match "${title}"`);
    }
  }

  /**
   * Verify element is enabled
   */
  static async assertElementEnabled(page: Page, selector: string, message?: string): Promise<void> {
    try {
      await expect(page.locator(selector)).toBeEnabled();
    } catch (error) {
      throw new Error(message || `Element ${selector} is not enabled`);
    }
  }

  /**
   * Verify element is disabled
   */
  static async assertElementDisabled(page: Page, selector: string, message?: string): Promise<void> {
    try {
      await expect(page.locator(selector)).toBeDisabled();
    } catch (error) {
      throw new Error(message || `Element ${selector} is not disabled`);
    }
  }

  /**
   * Verify an element has specific attribute value
   */
  static async assertElementAttribute(
    page: Page,
    selector: string,
    attribute: string,
    value: string,
    message?: string
  ): Promise<void> {
    try {
      await expect(page.locator(selector)).toHaveAttribute(attribute, value);
    } catch (error) {
      throw new Error(
        message || `Element ${selector} attribute ${attribute} does not match "${value}"`
      );
    }
  }

  /**
   * Verify element count matches expected
   */
  static async assertElementCount(
    page: Page,
    selector: string,
    count: number,
    message?: string
  ): Promise<void> {
    try {
      await expect(page.locator(selector)).toHaveCount(count);
    } catch (error) {
      throw new Error(message || `Element count for ${selector} does not match ${count}`);
    }
  }
}
