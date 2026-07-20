import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { logger } from '../logger/logger';

/**
 * SortComponent encapsulates listing configurations such as Sorting Order,
 * Display Mode (Grid/List), and Page Sizes.
 */
export class SortComponent extends BaseComponent {
  public readonly orderBySelect: Locator;
  public readonly viewModeSelect: Locator;
  public readonly pageSizeSelect: Locator;

  constructor(page: Page) {
    // Scopes to container containing selectors
    super(page, page.locator('.product-selectors'));

    this.orderBySelect = this.root.locator('#products-orderby');
    this.viewModeSelect = this.root.locator('#products-viewmode');
    this.pageSizeSelect = this.root.locator('#products-pagesize');
  }

  /**
   * Sort products by value/label option.
   */
  public async selectOrderBy(option: string): Promise<void> {
    logger.info(`SortComponent: Selecting Order By Option: ${option}`);

    // We can support selecting by value or text. Standard NopCommerce values:
    // Position (0), Name A-Z (5), Name Z-A (6), Price Low-High (10), Price High-Low (11), Created On (15)
    // We check options and match by partial text or select direct value.
    const normalized = option.toLowerCase();
    let label = 'Position';
    if (normalized.includes('price') && normalized.includes('low')) {
      label = 'Price: Low to High';
    } else if (normalized.includes('price') && normalized.includes('high')) {
      label = 'Price: High to Low';
    } else if (normalized.includes('name') && normalized.includes('a to z')) {
      label = 'Name: A to Z';
    } else if (normalized.includes('name') && normalized.includes('z to a')) {
      label = 'Name: Z to A';
    } else if (normalized.includes('created')) {
      label = 'Created on';
    }

    await this.orderBySelect.selectOption({ label: label });
  }

  /**
   * Select View Mode (Grid or List).
   */
  public async selectViewMode(mode: 'Grid' | 'List' | string): Promise<void> {
    logger.info(`SortComponent: Selecting View Mode: ${mode}`);
    const normalized = mode.toLowerCase();

    // Grid matches url/value ending with 'viewmode=grid' or select option
    if (normalized.includes('list')) {
      await this.viewModeSelect.selectOption({ label: 'List' });
    } else {
      await this.viewModeSelect.selectOption({ label: 'Grid' });
    }
  }

  /**
   * Select Page Size.
   */
  public async selectPageSize(size: string | number): Promise<void> {
    logger.info(`SortComponent: Selecting Page Size: ${size}`);
    await this.pageSizeSelect.selectOption(size.toString());
  }
}
export default SortComponent;
