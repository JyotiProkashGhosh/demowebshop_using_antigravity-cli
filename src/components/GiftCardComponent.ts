import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { logger } from '../logger/logger';

/**
 * GiftCardComponent encapsulates applying and removing gift card codes inside the cart page.
 */
export class GiftCardComponent extends BaseComponent {
  public readonly giftCardInput: Locator;
  public readonly applyButton: Locator;
  public readonly messageText: Locator;

  constructor(page: Page) {
    super(page, page.locator('.giftcard-box, .gift-card-coupon'));
    this.giftCardInput = this.root.locator('input.gift-card-coupon-code-input, #giftcardcouponcode');
    this.applyButton = this.root.locator('input[name="applygiftcardcouponcode"], .apply-gift-card-coupon-code-button');
    this.messageText = this.root.locator('.message, .giftcard-message, .validation-summary-errors');
  }

  public async applyGiftCard(code: string): Promise<void> {
    logger.info(`GiftCardComponent: Applying gift card code "${code}"`);
    await this.giftCardInput.fill(code);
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
