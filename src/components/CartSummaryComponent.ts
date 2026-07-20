import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { logger } from '../logger/logger';

/**
 * CartSummaryComponent encapsulates the cart subtotal, tax, discount, shipping, and grand total.
 */
export class CartSummaryComponent extends BaseComponent {
  public readonly subtotalText: Locator;
  public readonly discountText: Locator;
  public readonly shippingText: Locator;
  public readonly taxText: Locator;
  public readonly totalText: Locator;
  public readonly termsCheckbox: Locator;
  public readonly checkoutButton: Locator;

  constructor(page: Page, root: Locator) {
    super(page, root);
    this.subtotalText = this.root.locator('tr.order-subtotal td.cart-total-right, tr.order-subtotal .price');
    this.discountText = this.root.locator('tr.order-discount td.cart-total-right, tr.order-discount .price');
    this.shippingText = this.root.locator('tr.shipping-cost td.cart-total-right, tr.shipping-cost .price');
    this.taxText = this.root.locator('tr.tax-value td.cart-total-right, tr.tax-value .price');
    this.totalText = this.root.locator('tr.order-total td.cart-total-right, tr.order-total .price');
    this.termsCheckbox = this.page.locator('#termsofservice');
    this.checkoutButton = this.page.locator('#checkout');
  }

  private async parsePrice(locator: Locator): Promise<number> {
    if ((await locator.count()) === 0) return 0;
    const text = await locator.innerText();
    const clean = text.replace(/[^0-9.]/g, '');
    return clean ? parseFloat(clean) : 0;
  }

  public async getSubtotal(): Promise<number> {
    return await this.parsePrice(this.subtotalText);
  }

  public async getDiscount(): Promise<number> {
    return await this.parsePrice(this.discountText);
  }

  public async getShippingCost(): Promise<number> {
    return await this.parsePrice(this.shippingText);
  }

  public async getTax(): Promise<number> {
    return await this.parsePrice(this.taxText);
  }

  public async getTotal(): Promise<number> {
    return await this.parsePrice(this.totalText);
  }

  public async acceptTerms(): Promise<void> {
    logger.info('CartSummaryComponent: Checking Terms of Service checkbox');
    const checked = await this.termsCheckbox.isChecked();
    if (!checked) {
      await this.termsCheckbox.click();
    }
  }

  public async clickCheckout(): Promise<void> {
    logger.info('CartSummaryComponent: Clicking Checkout button');
    await this.checkoutButton.click();
  }
}
