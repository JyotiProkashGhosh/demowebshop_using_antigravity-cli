import { Page, Locator, Response } from 'playwright';
import { BasePage } from './base-page';
import { logger } from '../logger/logger';

/**
 * CompareProductsPage encapsulates the /compareproducts grid actions.
 */
export class CompareProductsPage extends BasePage {
  public readonly comparisonTable: Locator;
  public readonly clearCompareListButton: Locator;
  public readonly noDataMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.comparisonTable = this.page.getByRole('table').filter({ has: this.page.getByRole('row') }).or(this.page.locator('.compare-products-table'));
    this.clearCompareListButton = this.page.getByRole('button', { name: /clear list/i }).or(this.page.locator('.clear-list'));
    this.noDataMessage = this.page.getByText(/no products to compare|no items/i).or(this.page.locator('.no-data'));
  }

  /**
   * Opens the comparison list page.
   */
  public override async open(url = '/compareproducts'): Promise<Response | null> {
    logger.info('CompareProductsPage: Opening Compare Products page');
    return await super.open(url);
  }

  /**
   * Clears the compared products list.
   */
  public async clearCompareList(): Promise<void> {
    logger.info('CompareProductsPage: Clicking Clear List button');
    const isVisible = await this.clearCompareListButton.isVisible();
    if (isVisible) {
      await this.clearCompareListButton.click();
    }
  }

  /**
   * Retrieves compared product names.
   */
  public async getComparedProductNames(): Promise<string[]> {
    logger.debug('CompareProductsPage: Retrieving compared product names');
    const nameRows = this.page.locator('.compare-products-table tr.product-name td a');
    const count = await nameRows.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await nameRows.nth(i).innerText();
      names.push(text.trim());
    }
    return names;
  }

  /**
   * Removes a single product by name from comparison grid.
   */
  public async removeProduct(productName: string): Promise<void> {
    logger.info(`CompareProductsPage: Removing product from comparison: ${productName}`);

    // Find column matching productName
    const headers = this.page.locator('.compare-products-table tr.product-name td');
    const count = await headers.count();
    let colIndex = -1;
    for (let i = 0; i < count; i++) {
      const text = await headers.nth(i).innerText();
      if (text.trim().toLowerCase().includes(productName.toLowerCase())) {
        colIndex = i;
        break;
      }
    }

    if (colIndex !== -1) {
      // Click remove button in the same column (row tr.overview td button/input)
      const removeBtn = this.page
        .locator('.compare-products-table tr.overview td')
        .nth(colIndex)
        .locator('input.remove-button, input[value="Remove"], button, a')
        .first();
      await removeBtn.click();
    } else {
      throw new Error(`CompareProductsPage: Product "${productName}" not found in comparison grid.`);
    }
  }
}
export default CompareProductsPage;
