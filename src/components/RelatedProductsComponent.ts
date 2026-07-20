import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { logger } from '../logger/logger';

/**
 * RelatedProductsComponent handles associated product cards listed below details panels.
 */
export class RelatedProductsComponent extends BaseComponent {
  public readonly productCards: Locator;

  constructor(page: Page) {
    // Scopes to related products grid container
    super(page, page.locator('.related-products-grid'));
    this.productCards = this.root.locator('.product-item, .item-box');
  }

  /**
   * Gets total related products count.
   */
  public async getProductsCount(): Promise<number> {
    const isVisible = await this.root.isVisible();
    return isVisible ? await this.productCards.count() : 0;
  }

  /**
   * Clicks product link at index to open details.
   */
  public async clickProduct(index: number): Promise<void> {
    logger.info(`RelatedProductsComponent: Clicking related product at index: ${index}`);
    const card = this.productCards.nth(index);
    await card.locator('.product-title a').click();
  }

  /**
   * Clicks product matching name label.
   */
  public async clickProductByName(name: string): Promise<void> {
    logger.info(`RelatedProductsComponent: Clicking related product matching name: ${name}`);
    const card = this.productCards.filter({ hasText: name }).first();
    await card.locator('.product-title a').click();
  }
}
export default RelatedProductsComponent;
