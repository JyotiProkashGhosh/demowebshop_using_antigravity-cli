import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { logger } from '../logger/logger';

/**
 * MiniCartComponent encapsulates flyout mini cart logic.
 */
export class MiniCartComponent extends BaseComponent {
  public readonly topCartLink: Locator;
  public readonly itemsContainer: Locator;
  public readonly subtotalText: Locator;
  public readonly goToCartButton: Locator;

  constructor(page: Page) {
    super(page, page.locator('#flyout-cart'));
    this.topCartLink = this.page.locator('#topcartlink a');
    this.itemsContainer = this.root.locator('.items .item');
    this.subtotalText = this.root.locator('.totals, .totals strong');
    this.goToCartButton = this.root.locator('input[value="Go to cart"], .mini-cart-button');
  }

  public async hoverTopCart(): Promise<void> {
    logger.info('MiniCartComponent: Hovering over Top Cart Link');
    await this.topCartLink.hover();
    await this.root.waitFor({ state: 'visible', timeout: 3000 });
  }

  public async clickGoToCart(): Promise<void> {
    logger.info('MiniCartComponent: Clicking Go To Cart button');
    await this.goToCartButton.click();
  }

  public async getItemsCount(): Promise<number> {
    return await this.itemsContainer.count();
  }

  public async getMiniCartItemDetails(): Promise<{ name: string; quantity: number; price: number }[]> {
    const count = await this.itemsContainer.count();
    const items: { name: string; quantity: number; price: number }[] = [];
    for (let i = 0; i < count; i++) {
      const item = this.itemsContainer.nth(i);
      const name = (await item.locator('.name a').innerText()).trim();
      const qtyText = await item.locator('.quantity').innerText();
      const priceText = await item.locator('.price').innerText();

      const quantity = parseInt(qtyText.replace(/[^0-9]/g, ''), 10) || 0;
      const price = parseFloat(priceText.replace(/[^0-9.]/g, '')) || 0;
      items.push({ name, quantity, price });
    }
    return items;
  }

  public async getSubtotal(): Promise<number> {
    const text = await this.subtotalText.innerText();
    const clean = text.replace(/[^0-9.]/g, '');
    return clean ? parseFloat(clean) : 0;
  }
}
