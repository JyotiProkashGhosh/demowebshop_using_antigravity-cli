import { expect, Locator, Page } from '@playwright/test';
import { logger } from '../logger/logger';

/**
 * AssertionHelper contains custom assertions wrapping Playwright's `expect` library.
 * It ensures every assertion is logged appropriately, capturing successes and throwing detailed
 * errors on failures, avoiding silent failures and improving debuggability.
 */
export class AssertionHelper {
  /**
   * Asserts that an element contains the expected text.
   */
  public static async verifyText(
    locator: Locator,
    expectedText: string,
    options?: { timeout?: number }
  ): Promise<void> {
    logger.info(`Assertion: Verifying text contains "${expectedText}"`);
    try {
      await expect(locator).toContainText(expectedText, options);
      logger.debug('Assertion: Text match verified.');
    } catch (error) {
      logger.error(`Assertion failed: Expected text "${expectedText}" was not found: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Asserts the page title.
   */
  public static async verifyTitle(
    page: Page,
    expectedTitle: string | RegExp,
    options?: { timeout?: number }
  ): Promise<void> {
    logger.info(`Assertion: Verifying page title is "${expectedTitle}"`);
    try {
      await expect(page).toHaveTitle(expectedTitle, options);
      logger.debug('Assertion: Page title verified.');
    } catch (error) {
      logger.error(
        `Assertion failed: Expected title "${expectedTitle}" but was not found: ${(error as Error).message}`
      );
      throw error;
    }
  }

  /**
   * Asserts the page URL.
   */
  public static async verifyURL(
    page: Page,
    expectedUrl: string | RegExp,
    options?: { timeout?: number }
  ): Promise<void> {
    logger.info(`Assertion: Verifying URL matches "${expectedUrl}"`);
    try {
      await expect(page).toHaveURL(expectedUrl, options);
      logger.debug('Assertion: URL verified.');
    } catch (error) {
      logger.error(`Assertion failed: Expected URL "${expectedUrl}" but was not found: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Asserts element visibility.
   */
  public static async verifyVisible(locator: Locator, options?: { timeout?: number }): Promise<void> {
    logger.info('Assertion: Verifying element is visible.');
    try {
      await expect(locator).toBeVisible(options);
      logger.debug('Assertion: Visibility verified.');
    } catch (error) {
      logger.error(`Assertion failed: Element was not visible: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Asserts element is hidden or detached.
   */
  public static async verifyHidden(locator: Locator, options?: { timeout?: number }): Promise<void> {
    logger.info('Assertion: Verifying element is hidden.');
    try {
      await expect(locator).toBeHidden(options);
      logger.debug('Assertion: Invisibility verified.');
    } catch (error) {
      logger.error(`Assertion failed: Element was visible when expected hidden: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Asserts element is enabled.
   */
  public static async verifyEnabled(locator: Locator, options?: { timeout?: number }): Promise<void> {
    logger.info('Assertion: Verifying element is enabled.');
    try {
      await expect(locator).toBeEnabled(options);
      logger.debug('Assertion: Enabled state verified.');
    } catch (error) {
      logger.error(`Assertion failed: Element was disabled: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Asserts element is disabled.
   */
  public static async verifyDisabled(locator: Locator, options?: { timeout?: number }): Promise<void> {
    logger.info('Assertion: Verifying element is disabled.');
    try {
      await expect(locator).toBeDisabled(options);
      logger.debug('Assertion: Disabled state verified.');
    } catch (error) {
      logger.error(`Assertion failed: Element was enabled when expected disabled: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Asserts the element matching count.
   */
  public static async verifyCount(
    locator: Locator,
    expectedCount: number,
    options?: { timeout?: number }
  ): Promise<void> {
    logger.info(`Assertion: Verifying element count is ${expectedCount}`);
    try {
      await expect(locator).toHaveCount(expectedCount, options);
      logger.debug('Assertion: Count verified.');
    } catch (error) {
      logger.error(
        `Assertion failed: Expected count ${expectedCount} but count mismatched: ${(error as Error).message}`
      );
      throw error;
    }
  }

  /**
   * Asserts an element attribute value.
   */
  public static async verifyAttribute(
    locator: Locator,
    attributeName: string,
    expectedValue: string | RegExp,
    options?: { timeout?: number }
  ): Promise<void> {
    logger.info(`Assertion: Verifying attribute "${attributeName}" equals "${expectedValue}"`);
    try {
      await expect(locator).toHaveAttribute(attributeName, expectedValue, options);
      logger.debug('Assertion: Attribute value verified.');
    } catch (error) {
      logger.error(`Assertion failed: Attribute comparison failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Asserts a string contains another string.
   */
  public static verifyContains(actualText: string, expectedSubstring: string): void {
    logger.info(`Assertion: Verifying "${actualText}" contains "${expectedSubstring}"`);
    try {
      expect(actualText).toContain(expectedSubstring);
      logger.debug('Assertion: Substring verified.');
    } catch (error) {
      logger.error(`Assertion failed: Substring check failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Asserts that an input element is empty.
   */
  public static async verifyEmpty(locator: Locator, options?: { timeout?: number }): Promise<void> {
    logger.info('Assertion: Verifying element is empty.');
    try {
      await expect(locator).toBeEmpty(options);
      logger.debug('Assertion: Empty state verified.');
    } catch (error) {
      logger.error(`Assertion failed: Element was not empty: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Asserts that an input element is not empty.
   */
  public static async verifyNotEmpty(locator: Locator, options?: { timeout?: number }): Promise<void> {
    logger.info('Assertion: Verifying element is NOT empty.');
    try {
      await expect(locator).not.toBeEmpty(options);
      logger.debug('Assertion: Not empty state verified.');
    } catch (error) {
      logger.error(`Assertion failed: Element was empty when expected non-empty: ${(error as Error).message}`);
      throw error;
    }
  }

  // ==========================================
  // SOFT ASSERTION HELPERS (NON-BLOCKING)
  // ==========================================

  /**
   * Soft assertion: verifies element text without immediately aborting test execution.
   */
  public static async verifyTextSoft(
    locator: Locator,
    expectedText: string,
    options?: { timeout?: number }
  ): Promise<void> {
    logger.info(`Assertion (Soft): Verifying text contains "${expectedText}"`);
    await expect.soft(locator).toContainText(expectedText, options);
  }

  /**
   * Soft assertion: verifies element visibility without immediately aborting test execution.
   */
  public static async verifyVisibleSoft(locator: Locator, options?: { timeout?: number }): Promise<void> {
    logger.info('Assertion (Soft): Verifying element is visible.');
    await expect.soft(locator).toBeVisible(options);
  }

  /**
   * Soft assertion: verifies page title without immediately aborting test execution.
   */
  public static async verifyTitleSoft(
    page: Page,
    expectedTitle: string | RegExp,
    options?: { timeout?: number }
  ): Promise<void> {
    logger.info(`Assertion (Soft): Verifying page title is "${expectedTitle}"`);
    await expect.soft(page).toHaveTitle(expectedTitle, options);
  }

  /**
   * Soft assertion: verifies URL without immediately aborting test execution.
   */
  public static async verifyURLSoft(
    page: Page,
    expectedUrl: string | RegExp,
    options?: { timeout?: number }
  ): Promise<void> {
    logger.info(`Assertion (Soft): Verifying URL matches "${expectedUrl}"`);
    await expect.soft(page).toHaveURL(expectedUrl, options);
  }
}
