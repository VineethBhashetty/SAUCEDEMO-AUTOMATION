import { Page } from '@playwright/test';

/**
 * Helper functions for test automation
 */

/**
 * Wait for a specified duration
 */
export async function wait(milliseconds: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, milliseconds));
}

/**
 * Generate random string
 */
export function generateRandomString(length: number = 8): string {
  return Math.random().toString(36).substring(2, length + 2);
}

/**
 * Take screenshot helper
 */
export async function takeScreenshot(page: Page, filename: string): Promise<void> {
  await page.screenshot({ path: `./screenshots/${filename}.png` });
}

/**
 * Scroll to element
 */
export async function scrollToElement(page: Page, selector: string): Promise<void> {
  await page.locator(selector).scrollIntoViewIfNeeded();
}

/**
 * Check if element is visible
 */
export async function isElementVisible(page: Page, selector: string): Promise<boolean> {
  try {
    await page.waitForSelector(selector, { state: 'visible', timeout: 5000 });
    return true;
  } catch {
    return false;
  }
}

/**
 * Get all text content from multiple elements
 */
export async function getAllTextContent(page: Page, selector: string): Promise<string[]> {
  return await page.locator(selector).allTextContents();
}
