import { Page } from 'playwright';
import { PageFactory } from '../pages/page-factory';
import { CartPage } from '../pages/CartPage';
import { WishlistPage } from '../pages/WishlistPage';
import { logger } from '../logger/logger';

/**
 * CartCheckoutFlow coordinates aggregate workflows spanning Cart, Wishlist, and Checkout transitions.
 */
export class CartCheckoutFlow {
  private readonly page: Page;
  private readonly pageFactory: PageFactory;

  constructor(page: Page, pageFactory: PageFactory) {
    this.page = page;
    this.pageFactory = pageFactory;
    logger.debug(`CartCheckoutFlow: Initialized on URL: ${this.page.url()}`);
  }

  public async cartToCheckout(): Promise<void> {
    logger.info('CartCheckoutFlow: Proceeding from cart to checkout screen');
    const cartPage = this.pageFactory.getPage(CartPage);
    await cartPage.open();
    await cartPage.acceptTerms();
    await cartPage.clickCheckout();
  }

  public async wishlistToCart(productName: string): Promise<void> {
    logger.info(`CartCheckoutFlow: Moving product "${productName}" from wishlist directly to cart`);
    const wishlistPage = this.pageFactory.getPage(WishlistPage);
    await wishlistPage.open();
    await wishlistPage.moveToCart(productName);
  }

  public async cartPersistence(): Promise<void> {
    logger.info('CartCheckoutFlow: Executing browser reload to check cart persistence state');
    await this.page.reload({ waitUntil: 'load' });
  }
}
export default CartCheckoutFlow;
