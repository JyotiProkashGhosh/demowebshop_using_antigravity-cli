import { Page } from 'playwright';
import { PageFactory } from '../pages/page-factory';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { logger } from '../logger/logger';

/**
 * CartFlow coordinates adding items, updating quantities, applying coupons, and checking out.
 */
export class CartFlow {
  private readonly pageFactory: PageFactory;

  constructor(page: Page, pageFactory: PageFactory) {
    this.pageFactory = pageFactory;
    logger.debug(`CartFlow: Initialized on URL: ${page.url()}`);
  }

  public async addProduct(productPath: string, quantity: number): Promise<void> {
    logger.info(`CartFlow: Adding product "${productPath}" to cart with quantity: ${quantity}`);
    const productPage = this.pageFactory.getPage(ProductPage);
    await productPage.openProduct(productPath);
    await productPage.enterQuantity(quantity);
    await productPage.clickAddToCart();
  }

  public async removeProduct(productName: string): Promise<void> {
    logger.info(`CartFlow: Removing product "${productName}" from cart`);
    const cartPage = this.pageFactory.getPage(CartPage);
    await cartPage.open();
    await cartPage.removeProduct(productName);
  }

  public async updateQuantity(productName: string, quantity: number): Promise<void> {
    logger.info(`CartFlow: Updating quantity of "${productName}" to: ${quantity}`);
    const cartPage = this.pageFactory.getPage(CartPage);
    await cartPage.open();
    await cartPage.updateQuantity(productName, quantity);
  }

  public async applyCoupon(code: string): Promise<void> {
    logger.info(`CartFlow: Applying coupon code "${code}"`);
    const cartPage = this.pageFactory.getPage(CartPage);
    await cartPage.open();
    await cartPage.applyCoupon(code);
  }

  public async applyGiftCard(code: string): Promise<void> {
    logger.info(`CartFlow: Applying gift card code "${code}"`);
    const cartPage = this.pageFactory.getPage(CartPage);
    await cartPage.open();
    await cartPage.applyGiftCard(code);
  }

  public async estimateShipping(country: string, state: string, zip: string): Promise<void> {
    logger.info(`CartFlow: Estimating shipping to Country: ${country}, State: ${state}, Zip: ${zip}`);
    const cartPage = this.pageFactory.getPage(CartPage);
    await cartPage.open();
    await cartPage.estimateShipping(country, state, zip);
  }

  public async checkout(): Promise<void> {
    logger.info('CartFlow: Initiating checkout flow');
    const cartPage = this.pageFactory.getPage(CartPage);
    await cartPage.open();
    await cartPage.acceptTerms();
    await cartPage.clickCheckout();
  }
}
export default CartFlow;
