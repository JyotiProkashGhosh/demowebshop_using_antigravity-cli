import { Locator } from 'playwright';
import { logger } from '../logger/logger';

/**
 * ElementHelper provides static helper methods to extract collections of values
 * and evaluate states of individual or multiple Locator-based DOM elements.
 */
export class ElementHelper {
  /**
   * Retrieves an array of inner texts from all elements matching the Locator.
   */
  public static async getTextList(locator: Locator): Promise<string[]> {
    logger.debug('ElementHelper: Fetching text list for elements');
    try {
      return await locator.allInnerTexts();
    } catch (error) {
      logger.error(`ElementHelper: Failed to extract texts: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Counts the number of DOM nodes matching the locator.
   */
  public static async getCount(locator: Locator): Promise<number> {
    try {
      const count = await locator.count();
      logger.debug(`ElementHelper: Counted ${count} matching elements`);
      return count;
    } catch (error) {
      logger.error(`ElementHelper: Failed to count elements: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Extracts a list of attribute values from all elements matching the locator.
   */
  public static async getAttributeList(locator: Locator, attributeName: string): Promise<string[]> {
    logger.debug(`ElementHelper: Extracting attribute list for "${attributeName}"`);
    try {
      const elements = await locator.all();
      const attributes: string[] = [];
      for (const el of elements) {
        const val = await el.getAttribute(attributeName);
        if (val !== null) {
          attributes.push(val);
        }
      }
      return attributes;
    } catch (error) {
      logger.error(`ElementHelper: Failed to extract attributes: ${(error as Error).message}`);
      throw error;
    }
  }
}
