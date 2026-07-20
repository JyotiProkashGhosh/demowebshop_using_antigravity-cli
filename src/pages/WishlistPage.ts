import { Page, Locator, Response } from 'playwright';
import { BasePage } from './base-page';
import { WishlistItemComponent } from '../components/WishlistItemComponent';
import { logger } from '../logger/logger';

/**
 * WishlistPage encapsulates interactions on the /wishlist page.
 */
export class WishlistPage extends BasePage {
  public readonly wishlistRows: Locator;
  public readonly updateWishlistButton: Locator;
  public readonly addToCartButton: Locator;
  public readonly noDataMessage: Locator;
  public readonly shareLink: Locator;

  constructor(page: Page) {
    super(page);
    this.wishlistRows = this.page.getByRole('table').getByRole('row').filter({ has: this.page.getByRole('checkbox') }).or(this.page.locator('table.cart tbody tr'));
    this.updateWishlistButton = this.page.getByRole('button', { name: /update wishlist/i }).or(this.page.locator('input[name="updatewishlist"], .update-wishlist-button'));
    this.addToCartButton = this.page.getByRole('button', { name: /add to cart/i }).or(this.page.locator('input[name="addtocartbutton"], .wishlist-add-to-cart-button'));
    this.noDataMessage = this.page.getByText(/wishlist is empty|no items/i).or(this.page.locator('.wishlist-content, .no-data'));
    this.shareLink = this.page.getByRole('link', { name: /share|wishlist URL/i }).or(this.page.locator('a.share-link, .share-info a'));
  }

  public override async open(url = '/wishlist'): Promise<Response | null> {
    logger.info('WishlistPage: Opening Wishlist page');
    return await super.open(url);
  }

  public async getWishlistItems(): Promise<WishlistItemComponent[]> {
    const count = await this.wishlistRows.count();
    const items: WishlistItemComponent[] = [];
    for (let i = 0; i < count; i++) {
      items.push(new WishlistItemComponent(this.page, this.wishlistRows.nth(i)));
    }
    return items;
  }

  public async getWishlistCount(): Promise<number> {
    const countText = await this.page.locator('.wishlist-qty, #topwishlistlink .wishlist-qty').first().innerText();
    const match = countText.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  }

  public async findItemRowByName(productName: string): Promise<WishlistItemComponent | null> {
    const items = await this.getWishlistItems();
    for (const item of items) {
      const name = await item.getProductName();
      if (name.toLowerCase().includes(productName.toLowerCase())) {
        return item;
      }
    }
    return null;
  }

  public async updateQuantity(productName: string, qty: number): Promise<void> {
    logger.info(`WishlistPage: Updating quantity for "${productName}" to: ${qty}`);
    const row = await this.findItemRowByName(productName);
    if (row) {
      await row.setQuantity(qty);
      await this.updateWishlistButton.click();
    } else {
      throw new Error(`WishlistPage: Product "${productName}" not found in wishlist.`);
    }
  }

  public async removeProduct(productName: string): Promise<void> {
    logger.info(`WishlistPage: Removing product: ${productName}`);
    const row = await this.findItemRowByName(productName);
    if (row) {
      await row.selectRemove();
      await this.updateWishlistButton.click();
    } else {
      throw new Error(`WishlistPage: Product "${productName}" not found in wishlist.`);
    }
  }

  public async moveToCart(productName: string): Promise<void> {
    logger.info(`WishlistPage: Moving product to cart: ${productName}`);
    const row = await this.findItemRowByName(productName);
    if (row) {
      await row.selectAddToCart();
      await this.addToCartButton.click();
    } else {
      throw new Error(`WishlistPage: Product "${productName}" not found in wishlist.`);
    }
  }

  public async clearWishlist(): Promise<void> {
    logger.info('WishlistPage: Clearing all items from wishlist');
    const items = await this.getWishlistItems();
    for (const item of items) {
      await item.selectRemove();
    }
    if (items.length > 0) {
      await this.updateWishlistButton.click();
    }
  }

  public async isWishlistEmpty(): Promise<boolean> {
    const text = await this.noDataMessage.first().innerText();
    return text.toLowerCase().includes('empty') || text.toLowerCase().includes('no items');
  }

  public async shareWishlist(): Promise<string> {
    logger.info('WishlistPage: Retrieving share link URL');
    return (await this.shareLink.getAttribute('href')) || '';
  }

  public async getSuccessMessage(): Promise<string> {
    const banner = this.page.locator('.bar-notification.success, #bar-notification');
    const visible = await banner.isVisible();
    return visible ? (await banner.innerText()).trim() : '';
  }
}
export default WishlistPage;
