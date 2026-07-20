import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { logger } from '../logger/logger';

/**
 * ProductInfoComponent encapsulates static product details, SKU, and specifications.
 */
export class ProductInfoComponent extends BaseComponent {
  public readonly nameText: Locator;
  public readonly skuText: Locator;
  public readonly shortDescriptionText: Locator;
  public readonly fullDescriptionText: Locator;
  public readonly availabilityText: Locator;
  public readonly manufacturerLink: Locator;
  public readonly specificationRows: Locator;

  constructor(page: Page) {
    // Scopes to the product essential details panel
    super(page, page.locator('.product-essential, .page.product-details-page'));

    this.nameText = this.root.locator('.product-name h1');
    this.skuText = this.root.locator('.sku .value, [id^="sku-"]');
    this.shortDescriptionText = this.root.locator('.short-description');
    this.fullDescriptionText = this.root.locator('.full-description');
    this.availabilityText = this.root.locator('.stock .value, .availability .value');
    this.manufacturerLink = this.root.locator('.manufacturers a, a[href*="/manufacturer/"]');
    this.specificationRows = this.root.locator('.specification-table tr');
  }

  /**
   * Retrieves product name.
   */
  public async getName(): Promise<string> {
    return (await this.nameText.innerText()).trim();
  }

  /**
   * Retrieves SKU text.
   */
  public async getSku(): Promise<string> {
    const isVisible = await this.skuText.isVisible();
    return isVisible ? (await this.skuText.innerText()).trim() : '';
  }

  /**
   * Retrieves short description text.
   */
  public async getShortDescription(): Promise<string> {
    const isVisible = await this.shortDescriptionText.isVisible();
    return isVisible ? (await this.shortDescriptionText.innerText()).trim() : '';
  }

  /**
   * Retrieves full description text.
   */
  public async getFullDescription(): Promise<string> {
    const isVisible = await this.fullDescriptionText.isVisible();
    return isVisible ? (await this.fullDescriptionText.innerText()).trim() : '';
  }

  public async getAvailability(): Promise<string> {
    try {
      await this.availabilityText.waitFor({ state: 'visible', timeout: 5000 });
      return (await this.availabilityText.innerText()).trim();
    } catch {
      return '';
    }
  }

  /**
   * Retrieves manufacturer name.
   */
  public async getManufacturer(): Promise<string> {
    const isVisible = await this.manufacturerLink.isVisible();
    return isVisible ? (await this.manufacturerLink.innerText()).trim() : '';
  }

  /**
   * Extracts specification attributes as key-value pairs.
   */
  public async getSpecifications(): Promise<Record<string, string>> {
    logger.debug('ProductInfoComponent: Extracting product specifications');
    const specsTable = this.page.locator('.specification-table');
    const isVisible = await specsTable.isVisible();
    if (!isVisible) return {};

    const rowsCount = await this.specificationRows.count();
    const specs: Record<string, string> = {};
    for (let i = 0; i < rowsCount; i++) {
      const row = this.specificationRows.nth(i);
      const name = await row.locator('.spec-name').innerText();
      const value = await row.locator('.spec-value').innerText();
      specs[name.trim()] = value.trim();
    }
    return specs;
  }
}
export default ProductInfoComponent;
