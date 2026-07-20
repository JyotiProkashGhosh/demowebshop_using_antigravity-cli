import { Page, Locator, Response } from 'playwright';
import { BasePage } from './base-page';
import { CartItemComponent } from '../components/CartItemComponent';
import { CartSummaryComponent } from '../components/CartSummaryComponent';
import { CouponComponent } from '../components/CouponComponent';
import { GiftCardComponent } from '../components/GiftCardComponent';
import { ShippingEstimatorComponent } from '../components/ShippingEstimatorComponent';
import { logger } from '../logger/logger';

/**
 * CartPage encapsulates shopping cart page interactions.
 */
export class CartPage extends BasePage {
  public readonly cartRows: Locator;
  public readonly updateCartButton: Locator;
  public readonly continueShoppingButton: Locator;
  public readonly checkoutButton: Locator;
  public readonly noDataMessage: Locator;
  public readonly validationMessageBlock: Locator;

  private readonly summaryComponent: CartSummaryComponent;
  private readonly couponComponent: CouponComponent;
  private readonly giftCardComponent: GiftCardComponent;
  private readonly shippingEstimatorComponent: ShippingEstimatorComponent;

  constructor(page: Page) {
    super(page);
    this.cartRows = this.page.getByRole('table').getByRole('row').filter({ has: this.page.getByRole('checkbox') }).or(this.page.locator('table.cart tbody tr'));
    this.updateCartButton = this.page.getByRole('button', { name: /update shopping cart/i }).or(this.page.locator('input[name="updatecart"], .update-cart-button'));
    this.continueShoppingButton = this.page.getByRole('button', { name: /continue shopping/i }).or(this.page.locator('input[name="continueshopping"], .continue-shopping-button'));
    this.checkoutButton = this.page.getByRole('button', { name: /checkout/i }).or(this.page.locator('#checkout'));
    this.noDataMessage = this.page.getByText(/shopping cart is empty|no items/i).or(this.page.locator('.order-summary-content, .no-data'));
    this.validationMessageBlock = this.page.getByRole('alert').or(this.page.locator(
      '.message-error, .validation-summary-errors, .field-validation-error, #bar-notification.error'
    ));

    this.summaryComponent = new CartSummaryComponent(this.page, this.page.locator('.cart-total, .totals'));
    this.couponComponent = new CouponComponent(this.page);
    this.giftCardComponent = new GiftCardComponent(this.page);
    this.shippingEstimatorComponent = new ShippingEstimatorComponent(this.page);
  }

  public override async open(url = '/cart'): Promise<Response | null> {
    logger.info('CartPage: Opening Shopping Cart page');
    return await super.open(url);
  }

  public async getCartItems(): Promise<CartItemComponent[]> {
    const count = await this.cartRows.count();
    const items: CartItemComponent[] = [];
    for (let i = 0; i < count; i++) {
      items.push(new CartItemComponent(this.page, this.cartRows.nth(i)));
    }
    return items;
  }

  public async getCartCount(): Promise<number> {
    const countText = await this.page.locator('.cart-qty, #topcartlink .cart-qty').first().innerText();
    const match = countText.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  }

  public async findItemRowByName(productName: string): Promise<CartItemComponent | null> {
    const items = await this.getCartItems();
    for (const item of items) {
      const name = await item.getProductName();
      if (name.toLowerCase().includes(productName.toLowerCase())) {
        return item;
      }
    }
    return null;
  }

  public async updateQuantity(productName: string, qty: number): Promise<void> {
    logger.info(`CartPage: Updating quantity for "${productName}" to: ${qty}`);
    const row = await this.findItemRowByName(productName);
    if (row) {
      await row.setQuantity(qty);
      await this.updateCartButton.click();
    } else {
      throw new Error(`CartPage: Product "${productName}" not found in cart.`);
    }
  }

  public async increaseQuantity(productName: string, offset = 1): Promise<void> {
    logger.info(`CartPage: Increasing quantity for "${productName}" by ${offset}`);
    const row = await this.findItemRowByName(productName);
    if (row) {
      const current = await row.getQuantity();
      await row.setQuantity(current + offset);
      await this.updateCartButton.click();
    } else {
      throw new Error(`CartPage: Product "${productName}" not found in cart.`);
    }
  }

  public async decreaseQuantity(productName: string, offset = 1): Promise<void> {
    logger.info(`CartPage: Decreasing quantity for "${productName}" by ${offset}`);
    const row = await this.findItemRowByName(productName);
    if (row) {
      const current = await row.getQuantity();
      const next = Math.max(1, current - offset);
      await row.setQuantity(next);
      await this.updateCartButton.click();
    } else {
      throw new Error(`CartPage: Product "${productName}" not found in cart.`);
    }
  }

  public async removeProduct(productName: string): Promise<void> {
    logger.info(`CartPage: Removing product: ${productName}`);
    const row = await this.findItemRowByName(productName);
    if (row) {
      await row.selectRemove();
      await this.updateCartButton.click();
    } else {
      throw new Error(`CartPage: Product "${productName}" not found in cart.`);
    }
  }

  public async clearCart(): Promise<void> {
    logger.info('CartPage: Clearing all items from cart');
    const items = await this.getCartItems();
    for (const item of items) {
      await item.selectRemove();
    }
    if (items.length > 0) {
      await this.updateCartButton.click();
    }
  }

  public async clickContinueShopping(): Promise<void> {
    logger.info('CartPage: Clicking Continue Shopping button');
    await this.continueShoppingButton.click();
  }

  public async clickCheckout(): Promise<void> {
    logger.info('CartPage: Clicking Proceed to Checkout');
    await this.summaryComponent.clickCheckout();
  }

  public async acceptTerms(): Promise<void> {
    logger.info('CartPage: Accepting Terms of Service');
    await this.summaryComponent.acceptTerms();
  }

  public async applyCoupon(code: string): Promise<void> {
    await this.couponComponent.applyCoupon(code);
  }

  public async removeCoupon(): Promise<void> {
    logger.info('CartPage: Removing Coupon');
    // In NopCommerce, coupon removal is typically done by clicking a delete button/cross next to applied coupon in order summary totals
    const removeBtn = this.page.locator('.remove-discount-button, input[name="removediscountcouponcode"]');
    const visible = await removeBtn.isVisible();
    if (visible) {
      await removeBtn.click();
    }
  }

  public async applyGiftCard(code: string): Promise<void> {
    await this.giftCardComponent.applyGiftCard(code);
  }

  public async removeGiftCard(code: string): Promise<void> {
    logger.info(`CartPage: Removing Gift Card: ${code}`);
    // Click remove link/cross next to specific gift card code in totals table
    const removeBtn = this.page.locator(`.remove-gift-card-button, [onclick*="${code}"]`);
    const visible = await removeBtn.isVisible();
    if (visible) {
      await removeBtn.click();
    }
  }

  public async estimateShipping(country: string, stateProvince: string, zipCode: string): Promise<void> {
    await this.shippingEstimatorComponent.estimateShipping(country, stateProvince, zipCode);
  }

  public async getCartSubtotal(): Promise<number> {
    return await this.summaryComponent.getSubtotal();
  }

  public async getCartTotal(): Promise<number> {
    return await this.summaryComponent.getTotal();
  }

  public async getTax(): Promise<number> {
    return await this.summaryComponent.getTax();
  }

  public async getShippingCost(): Promise<number> {
    return await this.summaryComponent.getShippingCost();
  }

  public async isCartEmpty(): Promise<boolean> {
    const text = await this.noDataMessage.first().innerText();
    return text.toLowerCase().includes('empty') || text.toLowerCase().includes('no items');
  }

  public async getValidationMessage(): Promise<string> {
    try {
      const errorBar = this.page.locator('#bar-notification.error, .bar-notification.error');
      const staticMsg = this.validationMessageBlock;

      await Promise.race([
        errorBar.waitFor({ state: 'visible', timeout: 3000 }).catch(() => {}),
        staticMsg
          .first()
          .waitFor({ state: 'visible', timeout: 3000 })
          .catch(() => {}),
      ]);

      if (await errorBar.isVisible()) {
        return (await errorBar.innerText()).trim();
      }
      if (await staticMsg.first().isVisible()) {
        const count = await staticMsg.count();
        let combined = '';
        for (let i = 0; i < count; i++) {
          combined += ' ' + (await staticMsg.nth(i).innerText());
        }
        return combined.trim();
      }
      return '';
    } catch {
      return '';
    }
  }
}
export default CartPage;
