import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { logger } from '../logger/logger';

/**
 * FilterComponent encapsulates product catalog filters (usually price filters
 * on the left sidebar).
 */
export class FilterComponent extends BaseComponent {
  public readonly filterContainer: Locator;
  public readonly removeFilterLink: Locator;

  constructor(page: Page) {
    // Scopes to the product filter section or left side bar
    super(page, page.locator('.product-filters, .product-filters-wrapper'));

    this.filterContainer = this.root;
    this.removeFilterLink = this.root.locator('.remove-filter a');
  }

  /**
   * Selects a filter option by index or display name text.
   */
  public async selectFilterByText(text: string): Promise<void> {
    logger.info(`FilterComponent: Selecting filter: ${text}`);
    const filterLink = this.root.locator('a', { hasText: text }).first();
    await filterLink.click();
  }

  /**
   * Clears the current catalog price filter.
   */
  public async clearFilter(): Promise<void> {
    logger.info('FilterComponent: Clearing active product filter');
    const isVisible = await this.removeFilterLink.isVisible();
    if (isVisible) {
      await this.removeFilterLink.click();
    } else {
      logger.debug('FilterComponent: No active filter to clear.');
    }
  }

  /**
   * Retrieves all available filter option text labels.
   */
  public async getAvailableFilterTexts(): Promise<string[]> {
    const filters = this.root.locator('a');
    const count = await filters.count();
    const texts: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await filters.nth(i).innerText();
      if (!text.toLowerCase().includes('remove')) {
        texts.push(text.trim());
      }
    }
    return texts;
  }
}
export default FilterComponent;
