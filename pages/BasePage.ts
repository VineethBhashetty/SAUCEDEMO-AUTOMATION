import { Page } from '@playwright/test';

/**
 * Base Page Object - Contains common methods used by all page classes.
 */
export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL in the browser.
   */
  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
  }

  /**
   * Return the current page URL.
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Wait until the page is fully loaded.
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Click an element using its selector.
   */
  async click(selector: string): Promise<void> {
    await this.page.click(selector);
  }

  /**
   * Fill text into an input field.
   */
  async fillText(selector: string, text: string): Promise<void> {
    await this.page.fill(selector, text);
  }

  /**
   * Read the text content from an element.
   */
  async getText(selector: string): Promise<string> {
    return await this.page.textContent(selector) || '';
  }

  /**
   * Wait until an element is visible on the page.
   */
  async waitForElement(selector: string): Promise<void> {
    await this.page.waitForSelector(selector, { state: 'visible' });
  }
}
