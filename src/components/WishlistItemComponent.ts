import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { logger } from '../logger/logger';

/**
 * WishlistItemComponent encapsulates interactions for a single product row inside the wishlist table.
 */
export class WishlistItemComponent extends BaseComponent {
  public readonly addToCartCheckbox: Locator;
  public readonly removeCheckbox: Locator;
  public readonly productNameLink: Locator;
  public readonly unitPriceText: Locator;
  public readonly quantityInput: Locator;
  public readonly subtotalText: Locator;

  constructor(page: Page, root: Locator) {
    super(page, root);
    this.addToCartCheckbox = this.root.locator('td.add-to-cart input[type="checkbox"], input[name^="addtocart"]');
    this.removeCheckbox = this.root.locator(
      'td.remove-from-cart input[type="checkbox"], input[name^="removefromwishlist"]'
    );
    this.productNameLink = this.root.locator('td.product a.product-name');
    this.unitPriceText = this.root.locator('td.unit-price span.product-unit-price, td.unit-price');
    this.quantityInput = this.root.locator('td.qty input.qty-input, td.qty input');
    this.subtotalText = this.root.locator('td.subtotal span.product-subtotal, td.subtotal');
  }

  public async getProductName(): Promise<string> {
    return (await this.productNameLink.innerText()).trim();
  }

  public async getUnitPrice(): Promise<number> {
    const text = await this.unitPriceText.innerText();
    const clean = text.replace(/[^0-9.]/g, '');
    return clean ? parseFloat(clean) : 0;
  }

  public async getQuantity(): Promise<number> {
    const value = await this.quantityInput.getAttribute('value');
    return value ? parseInt(value, 10) : 0;
  }

  public async setQuantity(qty: number): Promise<void> {
    logger.info(`WishlistItemComponent: Setting quantity to: ${qty}`);
    await this.quantityInput.fill(qty.toString());
  }

  public async getSubtotal(): Promise<number> {
    const text = await this.subtotalText.innerText();
    const clean = text.replace(/[^0-9.]/g, '');
    return clean ? parseFloat(clean) : 0;
  }

  public async selectAddToCart(): Promise<void> {
    logger.info('WishlistItemComponent: Checking Add To Cart checkbox');
    const checked = await this.addToCartCheckbox.isChecked();
    if (!checked) {
      await this.addToCartCheckbox.click();
    }
  }

  public async selectRemove(): Promise<void> {
    logger.info('WishlistItemComponent: Checking Remove checkbox');
    const checked = await this.removeCheckbox.isChecked();
    if (!checked) {
      await this.removeCheckbox.click();
    }
  }
}
