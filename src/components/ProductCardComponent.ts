import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { ProductSummary } from '../models/ProductSummary';
import { logger } from '../logger/logger';

/**
 * ProductCardComponent represents a single product card inside listing grids.
 */
export class ProductCardComponent extends BaseComponent {
  public readonly titleLink: Locator;
  public readonly priceText: Locator;
  public readonly compareButton: Locator;

  constructor(page: Page, rootLocator: Locator) {
    // Scoped to the individual product card element
    super(page, rootLocator);
    this.titleLink = this.root.locator('.product-title a');
    this.priceText = this.root.locator('.prices .actual-price, .actual-price');
    this.compareButton = this.root.locator('.add-to-compare-list-button');
  }

  /**
   * Retrieves the title of the product.
   */
  public async getTitle(): Promise<string> {
    return await this.titleLink.innerText();
  }

  /**
   * Retrieves the price as text.
   */
  public async getPriceText(): Promise<string> {
    const isVisible = await this.priceText.isVisible();
    if (isVisible) {
      return await this.priceText.innerText();
    }
    return '';
  }

  /**
   * Retrieves the price parsed as a float number.
   */
  public async getPriceNumber(): Promise<number> {
    const text = await this.getPriceText();
    const clean = text.replace(/[^0-9.]/g, '');
    return clean ? parseFloat(clean) : 0;
  }

  /**
   * Clicks the product title to open the details page.
   */
  public async openDetails(): Promise<void> {
    logger.info(`ProductCardComponent: Clicking details for product: ${await this.getTitle()}`);
    await this.titleLink.click();
  }

  /**
   * Clicks the compare button.
   */
  public async addCompare(): Promise<void> {
    logger.info(`ProductCardComponent: Adding product to compare list: ${await this.getTitle()}`);
    await this.compareButton.click();
  }

  /**
   * Collects details and maps them to a ProductSummary model.
   */
  public async getSummary(): Promise<ProductSummary> {
    return {
      name: await this.getTitle(),
      price: await this.getPriceNumber(),
      priceText: await this.getPriceText(),
    };
  }
}
export default ProductCardComponent;
