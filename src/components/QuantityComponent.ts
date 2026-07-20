import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { logger } from '../logger/logger';

/**
 * QuantityComponent handles input fields containing item counts.
 */
export class QuantityComponent extends BaseComponent {
  public readonly quantityInput: Locator;

  constructor(page: Page) {
    // Scopes to add to cart or add to wishlist quantity wrapper
    super(page, page.locator('.add-to-cart, .qty-wrapper, .add-to-wishlist'));

    this.quantityInput = this.root.locator('.qty-input, [id$="EnteredQuantity"]');
  }

  /**
   * Retrieves quantity entered as number.
   */
  public async getQuantity(): Promise<number> {
    const val = await this.quantityInput.inputValue();
    return parseInt(val, 10) || 0;
  }

  /**
   * Fills quantity input field with a specific string or number.
   */
  public async setQuantity(quantity: number | string): Promise<void> {
    logger.info(`QuantityComponent: Setting quantity to: ${quantity}`);
    await this.quantityInput.fill(quantity.toString());
  }

  /**
   * Increments quantity count by 1.
   */
  public async increment(): Promise<void> {
    logger.info('QuantityComponent: Incrementing quantity');
    const current = await this.getQuantity();
    await this.setQuantity(current + 1);
  }

  /**
   * Decrements quantity count by 1.
   */
  public async decrement(): Promise<void> {
    logger.info('QuantityComponent: Decrementing quantity');
    const current = await this.getQuantity();
    if (current > 1) {
      await this.setQuantity(current - 1);
    }
  }
}
export default QuantityComponent;
