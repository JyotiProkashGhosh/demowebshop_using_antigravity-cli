import { Page, Locator, Response } from 'playwright';
import { BasePage } from './base-page';
import { SortComponent } from '../components/SortComponent';
import { FilterComponent } from '../components/FilterComponent';
import { ProductCardComponent } from '../components/ProductCardComponent';
import { ProductSummary } from '../models/ProductSummary';
import { logger } from '../logger/logger';

/**
 * ManufacturerPage encapsulates locators and actions for manufacturer catalog pages
 * (e.g. Tricentis, Apple, HP, etc. listed at /manufacturer/all).
 */
export class ManufacturerPage extends BasePage {
  public readonly sortComponent: SortComponent;
  public readonly filterComponent: FilterComponent;

  // Header and grid locators
  public readonly pageTitle: Locator;
  public readonly productCards: Locator;
  public readonly manufacturerLinks: Locator;

  constructor(page: Page) {
    super(page);
    this.sortComponent = new SortComponent(page);
    this.filterComponent = new FilterComponent(page);

    this.pageTitle = this.page.getByRole('heading', { level: 1 }).or(this.page.locator('.page-title h1'));
    this.productCards = this.page.locator(
      '.product-grid .product-item, .product-grid .item-box, .product-list .product-item, .product-list .item-box'
    );
    this.manufacturerLinks = this.page.getByRole('link').filter({ hasText: /[a-zA-Z]+/ }).or(this.page.locator('.manufacturer-grid a, a[href*="/manufacturer/"]'));
  }

  /**
   * Opens the manufacturer page directly by its path (e.g. /tricentis).
   */
  public async openManufacturer(path: string): Promise<Response | null> {
    logger.info(`ManufacturerPage: Navigating to manufacturer path: ${path}`);
    return await this.open(path);
  }

  /**
   * Opens the /manufacturer/all directory page.
   */
  public async openAllManufacturers(): Promise<Response | null> {
    logger.info('ManufacturerPage: Navigating to All Manufacturers Directory');
    return await this.open('/manufacturer/all');
  }

  /**
   * Retrieves page header name text.
   */
  public async getManufacturerTitle(): Promise<string> {
    logger.debug('ManufacturerPage: Retrieving manufacturer page title');
    return await this.pageTitle.innerText();
  }

  /**
   * Gets visible products count.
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
   * Filter manufacturer products by sidebar price filter option.
   */
  public async filterProducts(filterText: string): Promise<void> {
    await this.filterComponent.selectFilterByText(filterText);
  }

  /**
   * Collects details of all visible manufacturer products.
   */
  public async getManufacturerProducts(): Promise<ProductSummary[]> {
    logger.debug('ManufacturerPage: Collecting product summaries from manufacturer listing');
    const count = await this.getProductCount();
    const products: ProductSummary[] = [];
    for (let i = 0; i < count; i++) {
      const card = new ProductCardComponent(this.page, this.productCards.nth(i));
      products.push(await card.getSummary());
    }
    return products;
  }
}
export default ManufacturerPage;
