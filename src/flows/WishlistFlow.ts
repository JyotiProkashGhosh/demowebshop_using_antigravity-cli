import { Page } from 'playwright';
import { PageFactory } from '../pages/page-factory';
import { ProductPage } from '../pages/ProductPage';
import { WishlistPage } from '../pages/WishlistPage';
import { logger } from '../logger/logger';

/**
 * WishlistFlow coordinates adding, removing, sharing, and moving items to cart.
 */
export class WishlistFlow {
  private readonly pageFactory: PageFactory;

  constructor(page: Page, pageFactory: PageFactory) {
    this.pageFactory = pageFactory;
    logger.debug(`WishlistFlow: Initialized on URL: ${page.url()}`);
  }

  public async addToWishlist(productPath: string, quantity: number): Promise<void> {
    logger.info(`WishlistFlow: Adding product "${productPath}" to wishlist with quantity: ${quantity}`);
    const productPage = this.pageFactory.getPage(ProductPage);
    await productPage.openProduct(productPath);
    await productPage.enterQuantity(quantity);
    await productPage.clickAddToWishlist();
  }

  public async removeFromWishlist(productName: string): Promise<void> {
    logger.info(`WishlistFlow: Removing product "${productName}" from wishlist`);
    const wishlistPage = this.pageFactory.getPage(WishlistPage);
    await wishlistPage.open();
    await wishlistPage.removeProduct(productName);
  }

  public async moveToCart(productName: string): Promise<void> {
    logger.info(`WishlistFlow: Moving product "${productName}" from wishlist to cart`);
    const wishlistPage = this.pageFactory.getPage(WishlistPage);
    await wishlistPage.open();
    await wishlistPage.moveToCart(productName);
  }

  public async shareWishlist(): Promise<string> {
    logger.info('WishlistFlow: Sharing wishlist');
    const wishlistPage = this.pageFactory.getPage(WishlistPage);
    await wishlistPage.open();
    return await wishlistPage.shareWishlist();
  }
}
export default WishlistFlow;
