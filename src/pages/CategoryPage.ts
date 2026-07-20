import { Page, Locator, Response } from 'playwright';
import { BasePage } from './base-page';
import { CategoryMenuComponent } from '../components/CategoryMenuComponent';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import { SortComponent } from '../components/SortComponent';
import { FilterComponent } from '../components/FilterComponent';
import { PaginationComponent } from '../components/PaginationComponent';
import { ProductCardComponent } from '../components/ProductCardComponent';
import { ProductSummary } from '../models/ProductSummary';
import { logger } from '../logger/logger';

/**
 * CategoryPage encapsulates locators and actions for catalog category pages
 * (e.g. Books, Computers, Electronics, Apparel, Jewelry, Gift Cards).
 */
export class CategoryPage extends BasePage {
  public readonly categoryMenu: CategoryMenuComponent;
  public readonly breadcrumb: BreadcrumbComponent;
  public readonly sortComponent: SortComponent;
  public readonly filterComponent: FilterComponent;
  public readonly pagination: PaginationComponent;

  // Title and grid locators
  public readonly pageTitle: Locator;
  public readonly productCards: Locator;

  constructor(page: Page) {
    super(page);
    this.categoryMenu = new CategoryMenuComponent(page);
    this.breadcrumb = new BreadcrumbComponent(page);
    this.sortComponent = new SortComponent(page);
    this.filterComponent = new FilterComponent(page);
    this.pagination = new PaginationComponent(page);

    this.pageTitle = this.page.getByRole('heading', { level: 1 }).or(this.page.locator('.page-title h1'));
    this.productCards = this.page.locator(
      '.product-grid .product-item, .product-grid .item-box, .product-list .product-item, .product-list .item-box'
    );
  }

  /**
   * Navigates directly to any category page by url path or slug.
   */
  public async openCategory(path: string): Promise<Response | null> {
    logger.info(`CategoryPage: Opening category path: ${path}`);
    return await this.open(path);
  }

  public async openBooks(): Promise<Response | null> {
    logger.info('CategoryPage: Navigating to Books');
    return await this.open('/books');
  }

  public async openComputers(): Promise<Response | null> {
    logger.info('CategoryPage: Navigating to Computers');
    return await this.open('/computers');
  }

  public async openElectronics(): Promise<Response | null> {
    logger.info('CategoryPage: Navigating to Electronics');
    return await this.open('/electronics');
  }

  public async openApparel(): Promise<Response | null> {
    logger.info('CategoryPage: Navigating to Apparel & Shoes');
    return await this.open('/apparel-shoes');
  }

  public async openJewelry(): Promise<Response | null> {
    logger.info('CategoryPage: Navigating to Jewelry');
    return await this.open('/jewelry');
  }

  public async openGiftCards(): Promise<Response | null> {
    logger.info('CategoryPage: Navigating to Gift Cards');
    return await this.open('/gift-cards');
  }

  /**
   * Retrieves the title of the category page.
   */
  public async getCategoryTitle(): Promise<string> {
    logger.debug('CategoryPage: Retrieving category title');
    return await this.pageTitle.innerText();
  }

  /**
   * Gets list of visible products count.
   */
  public async getProductCount(): Promise<number> {
    return await this.productCards.count();
  }

  /**
   * Sort products by value/label option.
   */
  public async sortProducts(option: string): Promise<void> {
    await this.sortComponent.selectOrderBy(option);
  }

  /**
   * Filters products using price sidebar options matching filterText name.
   */
  public async filterProducts(filterText: string): Promise<void> {
    await this.filterComponent.selectFilterByText(filterText);
  }

  /**
   * Navigates to the next page of products.
   */
  public async goToNextPage(): Promise<void> {
    await this.pagination.clickNext();
  }

  /**
   * Navigates to the previous page of products.
   */
  public async goToPreviousPage(): Promise<void> {
    await this.pagination.clickPrevious();
  }

  /**
   * Navigates to a specific page number.
   */
  public async selectPage(pageNumber: string | number): Promise<void> {
    await this.pagination.selectPage(pageNumber);
  }

  /**
   * Collects details of all visible category products.
   */
  public async getCategoryProducts(): Promise<ProductSummary[]> {
    logger.debug('CategoryPage: Collecting product summaries from category listing');
    const count = await this.getProductCount();
    const products: ProductSummary[] = [];
    for (let i = 0; i < count; i++) {
      const card = new ProductCardComponent(this.page, this.productCards.nth(i));
      products.push(await card.getSummary());
    }
    return products;
  }
}
export default CategoryPage;
