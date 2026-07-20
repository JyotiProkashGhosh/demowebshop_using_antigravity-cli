import { Page } from 'playwright';
import { PageFactory } from '../pages/page-factory';
import { CategoryPage } from '../pages/CategoryPage';
import { ManufacturerPage } from '../pages/ManufacturerPage';
import { logger } from '../logger/logger';

/**
 * CatalogFlow coordinates browsing, sorting, paging and comparison catalog operations.
 */
export class CatalogFlow {
  private readonly page: Page;
  private readonly pageFactory: PageFactory;

  constructor(page: Page, pageFactory: PageFactory) {
    this.page = page;
    this.pageFactory = pageFactory;
  }

  /**
   * Navigates to a specific category page by its URL path.
   */
  public async browseCategory(path: string): Promise<void> {
    logger.info(`CatalogFlow: Browsing category: ${path}`);
    const categoryPage = this.pageFactory.getPage(CategoryPage);
    await categoryPage.openCategory(path);
  }

  /**
   * Navigates to a manufacturer page by path.
   */
  public async browseManufacturer(path: string): Promise<void> {
    logger.info(`CatalogFlow: Browsing manufacturer: ${path}`);
    const manufacturerPage = this.pageFactory.getPage(ManufacturerPage);
    await manufacturerPage.openManufacturer(path);
  }

  /**
   * Selects ordering configuration on CategoryPage.
   */
  public async sortProducts(option: string): Promise<void> {
    logger.info(`CatalogFlow: Sorting catalog listing by: ${option}`);
    const categoryPage = this.pageFactory.getPage(CategoryPage);
    await categoryPage.sortProducts(option);
  }

  /**
   * Selects price sidebar filter options on CategoryPage.
   */
  public async filterCatalog(filterText: string): Promise<void> {
    logger.info(`CatalogFlow: Filtering catalog by option text: ${filterText}`);
    const categoryPage = this.pageFactory.getPage(CategoryPage);
    await categoryPage.filterProducts(filterText);
  }

  /**
   * Clears active sidebar filters.
   */
  public async clearFilters(): Promise<void> {
    logger.info('CatalogFlow: Clearing catalog filters');
    const categoryPage = this.pageFactory.getPage(CategoryPage);
    await categoryPage.filterComponent.clearFilter();
  }

  /**
   * Navigates directly to a target listing page.
   */
  public async navigatePages(pageNumber: string | number): Promise<void> {
    logger.info(`CatalogFlow: Navigating catalog to page: ${pageNumber}`);
    const categoryPage = this.pageFactory.getPage(CategoryPage);
    await categoryPage.selectPage(pageNumber);
  }

  /**
   * Open details page for a specific product name.
   */
  public async openProduct(productName: string): Promise<void> {
    logger.info(`CatalogFlow: Opening details page for product: ${productName}`);
    const productCard = this.page.locator('.product-item, .item-box', { hasText: productName }).first();
    await productCard.locator('.product-title a').click();
  }

  /**
   * Adds products to the Comparison list and navigates to compare page.
   */
  public async addProductsToCompare(productNames: string[]): Promise<void> {
    logger.info(`CatalogFlow: Adding products to compare: ${JSON.stringify(productNames)}`);
    const listingUrl = this.page.url();

    for (let i = 0; i < productNames.length; i++) {
      const name = productNames[i];
      // Navigate to details page
      const titleLink = this.page
        .locator('.product-item, .item-box', { hasText: name })
        .first()
        .locator('.product-title a');
      await titleLink.click();

      // Click compare button
      const compareBtn = this.page.locator('.add-to-compare-list-button');
      await compareBtn.click();

      // If there are more products to add, go back to listing
      if (i < productNames.length - 1) {
        await this.page.goto(listingUrl);
      }
    }
  }
}
export default CatalogFlow;
