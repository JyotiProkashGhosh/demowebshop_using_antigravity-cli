import { Page, Locator, Response } from 'playwright';
import { BasePage } from './base-page';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import { SortComponent } from '../components/SortComponent';
import { FilterComponent } from '../components/FilterComponent';
import { logger } from '../logger/logger';

/**
 * CatalogPage encapsulates generic product listings, breadcrumb trails,
 * and comparison operations.
 */
export class CatalogPage extends BasePage {
  public readonly breadcrumb: BreadcrumbComponent;
  public readonly sortComponent: SortComponent;
  public readonly filterComponent: FilterComponent;

  // Comparison locators
  public readonly compareProductsLink: Locator;
  public readonly comparisonTable: Locator;
  public readonly productCards: Locator;
  public readonly clearCompareListButton: Locator;

  constructor(page: Page) {
    super(page);
    this.breadcrumb = new BreadcrumbComponent(page);
    this.sortComponent = new SortComponent(page);
    this.filterComponent = new FilterComponent(page);

    this.compareProductsLink = this.page.getByRole('link', { name: /compare/i }).or(this.page.locator('a[href*="/compareproducts"]'));
    this.comparisonTable = this.page.getByRole('table').filter({ has: this.page.getByRole('row') }).or(this.page.locator('.compare-products-table'));
    this.productCards = this.page.locator(
      '.product-grid .product-item, .product-grid .item-box, .product-list .product-item, .product-list .item-box'
    );
    this.clearCompareListButton = this.page.getByRole('button', { name: /clear list/i }).or(this.page.locator('.clear-list'));
  }

  /**
   * Navigates to the Compare Products page.
   */
  public async openCompareProducts(): Promise<Response | null> {
    logger.info('CatalogPage: Opening Compare Products Page');
    return await this.open('/compareproducts');
  }

  /**
   * Clears the Compare Products list.
   */
  public async clearCompareList(): Promise<void> {
    logger.info('CatalogPage: Clearing comparison list');
    const isVisible = await this.clearCompareListButton.isVisible();
    if (isVisible) {
      await this.clearCompareListButton.click();
    }
  }

  /**
   * Retrieves compared product names from the comparison grid.
   */
  public async getComparedProductNames(): Promise<string[]> {
    logger.debug('CatalogPage: Retrieving compared product titles');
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
   * Click Compare button on product card.
   */
  public async addProductToCompare(productName: string): Promise<void> {
    logger.info(`CatalogPage: Clicking Add To Compare for product: ${productName}`);
    const productCard = this.page.locator('.product-item, .item-box', { hasText: productName }).first();
    const compareBtn = productCard.locator('.add-to-compare-list-button');
    await compareBtn.click();
  }
}
export default CatalogPage;
