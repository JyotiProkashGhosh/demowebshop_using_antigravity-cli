import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { logger } from '../logger/logger';

/**
 * CouponComponent encapsulates applying and removing discount coupon codes.
 */
export class CouponComponent extends BaseComponent {
  public readonly couponInput: Locator;
  public readonly applyButton: Locator;
  public readonly messageText: Locator;

  constructor(page: Page) {
    super(page, page.locator('.coupon-box, .discount-coupon-code'));
    this.couponInput = this.root.locator('input.coupon-code-input, #discountcouponcode');
    this.applyButton = this.root.locator('input[name="applydiscountcouponcode"], .apply-discount-coupon-code-button');
    this.messageText = this.root.locator('.message, .coupon-message, .validation-summary-errors');
  }

  public async applyCoupon(code: string): Promise<void> {
    logger.info(`CouponComponent: Applying coupon code "${code}"`);
    await this.couponInput.fill(code);
    await this.applyButton.click();
  }

  public async getMessage(): Promise<string> {
    try {
      await this.messageText.first().waitFor({ state: 'visible', timeout: 3000 });
      const count = await this.messageText.count();
      let combined = '';
      for (let i = 0; i < count; i++) {
        combined += ' ' + (await this.messageText.nth(i).innerText());
      }
      return combined.trim();
    } catch {
      return '';
    }
  }
}
