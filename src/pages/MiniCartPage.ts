import { Page } from 'playwright';
import { BasePage } from './base-page';
import { MiniCartComponent } from '../components/MiniCartComponent';

/**
 * MiniCartPage encapsulates interactions on the top menu flyout mini cart.
 */
export class MiniCartPage extends BasePage {
  private readonly miniCartComponent: MiniCartComponent;

  constructor(page: Page) {
    super(page);
    this.miniCartComponent = new MiniCartComponent(this.page);
  }

  public async openMiniCart(): Promise<void> {
    await this.miniCartComponent.hoverTopCart();
  }

  public async viewCart(): Promise<void> {
    await this.openMiniCart();
    await this.miniCartComponent.clickGoToCart();
  }

  public async viewWishlist(): Promise<void> {
    // Open wishlist directly via user-facing link role with fallback
    await this.page.getByRole('link', { name: /wishlist/i }).first().or(this.page.locator('#topwishlistlink a')).click();
  }

  public async getMiniCartItems(): Promise<{ name: string; quantity: number; price: number }[]> {
    await this.openMiniCart();
    return await this.miniCartComponent.getMiniCartItemDetails();
  }

  public async getMiniCartCount(): Promise<number> {
    const text = await this.page.locator('.cart-qty, #topcartlink .cart-qty').first().innerText();
    const match = text.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  }
}
export default MiniCartPage;
