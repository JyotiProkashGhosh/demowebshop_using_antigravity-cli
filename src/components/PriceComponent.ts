import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { PriceInfo } from '../models/PriceInfo';

/**
 * PriceComponent encapsulates product price details and comparisons.
 */
export class PriceComponent extends BaseComponent {
  public readonly actualPriceText: Locator;
  public readonly oldPriceText: Locator;

  constructor(page: Page) {
    // Scopes to price container
    super(page, page.locator('.product-essential .prices'));

    this.actualPriceText = this.root
      .locator('[itemprop="price"], [class*="price-value-"], [id^="price-val-"], .price-value, .actual-price')
      .first();
    this.oldPriceText = this.root.locator('.old-product-price span, .old-product-price, .old-price').first();
  }

  /**
   * Gets actual price as text string.
   */
  public async getActualPriceText(): Promise<string> {
    try {
      await this.actualPriceText.waitFor({ state: 'visible', timeout: 5000 });
      return (await this.actualPriceText.innerText()).trim();
    } catch {
      return '';
    }
  }

  /**
   * Gets actual price parsed as float number.
   */
  public async getActualPrice(): Promise<number> {
    const text = await this.getActualPriceText();
    const clean = text.replace(/[^0-9.]/g, '');
    return clean ? parseFloat(clean) : 0;
  }

  /**
   * Gets old price as text string.
   */
  public async getOldPriceText(): Promise<string> {
    try {
      await this.oldPriceText.waitFor({ state: 'visible', timeout: 5000 });
      return (await this.oldPriceText.innerText()).trim();
    } catch {
      return '';
    }
  }

  /**
   * Gets old price parsed as float number.
   */
  public async getOldPrice(): Promise<number> {
    const text = await this.getOldPriceText();
    const clean = text.replace(/[^0-9.]/g, '');
    return clean ? parseFloat(clean) : 0;
  }

  /**
   * Combines values into PriceInfo model.
   */
  public async getPriceInfo(): Promise<PriceInfo> {
    return {
      price: await this.getActualPrice(),
      priceText: await this.getActualPriceText(),
      oldPrice: await this.getOldPrice(),
      oldPriceText: await this.getOldPriceText(),
    };
  }
}
export default PriceComponent;
