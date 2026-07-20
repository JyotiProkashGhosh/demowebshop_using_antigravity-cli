import { Page } from 'playwright';
import { PageFactory } from '../pages/page-factory';
import { ProductPage } from '../pages/ProductPage';
import { EmailFriendPage } from '../pages/EmailFriendPage';
import { ProductOption } from '../models/ProductOption';
import { logger } from '../logger/logger';

/**
 * ProductFlow coordinates configuration, quantity updates, carting, and emailing friends.
 */
export class ProductFlow {
  private readonly pageFactory: PageFactory;

  constructor(page: Page, pageFactory: PageFactory) {
    this.pageFactory = pageFactory;
    logger.debug(`ProductFlow: Initialized on URL: ${page.url()}`);
  }

  /**
   * Directly navigates to a product details page.
   */
  public async openProduct(productUrlPath: string): Promise<void> {
    logger.info(`ProductFlow: Navigating directly to path: ${productUrlPath}`);
    const productPage = this.pageFactory.getPage(ProductPage);
    await productPage.openProduct(productUrlPath);
  }

  /**
   * Configures product attributes (Size, Color, custom texts).
   */
  public async configureProduct(config: ProductOption): Promise<void> {
    logger.info('ProductFlow: Configuring product attributes');
    const productPage = this.pageFactory.getPage(ProductPage);

    if (config.attributes) {
      await productPage.attributeComponent.fillAttributes(config.attributes);
    }

    if (config.quantity !== undefined) {
      await productPage.setQuantity(config.quantity);
    }
  }

  /**
   * Sets quantity and returns actual quantity.
   */
  public async changeQuantity(qty: number | string): Promise<void> {
    logger.info(`ProductFlow: Changing product quantity to: ${qty}`);
    const productPage = this.pageFactory.getPage(ProductPage);
    await productPage.setQuantity(qty);
  }

  /**
   * Adds current product details configurations to shopping cart.
   */
  public async addToCart(): Promise<void> {
    logger.info('ProductFlow: Executing Add To Cart');
    const productPage = this.pageFactory.getPage(ProductPage);
    await productPage.clickAddToCart();
  }

  /**
   * Adds current product details configurations to Wishlist.
   */
  public async addToWishlist(): Promise<void> {
    logger.info('ProductFlow: Executing Add To Wishlist');
    const productPage = this.pageFactory.getPage(ProductPage);
    await productPage.clickAddToWishlist();
  }

  /**
   * Click Compare link to navigate to comparison grid.
   */
  public async compareProduct(): Promise<void> {
    logger.info('ProductFlow: Clicking Add to Compare list');
    const productPage = this.pageFactory.getPage(ProductPage);
    await productPage.clickCompare();
  }

  /**
   * Fills and submits the Email Friend form.
   */
  public async emailFriend(friendEmail: string, yourEmail: string, personalMessage = ''): Promise<void> {
    logger.info(`ProductFlow: Executing Email Friend flow to ${friendEmail}`);
    const productPage = this.pageFactory.getPage(ProductPage);

    // Check if we are on the details page, then click Email Friend
    const isEmailFriendBtnVisible = await productPage.emailFriendButton.isVisible();
    if (isEmailFriendBtnVisible) {
      await productPage.clickEmailFriend();
    }

    const emailPage = this.pageFactory.getPage(EmailFriendPage);
    await emailPage.submitEmailFriend(friendEmail, yourEmail, personalMessage);
  }
}
export default ProductFlow;
