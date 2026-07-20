import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { logger } from '../logger/logger';

/**
 * HeaderComponent handles global header interactions including authentication links,
 * account settings, and navigation to wishlist/cart.
 */
export class HeaderComponent extends BaseComponent {
  public readonly loginLink: Locator;
  public readonly registerLink: Locator;
  public readonly logoutLink: Locator;
  public readonly myAccountLink: Locator;
  public readonly shoppingCartLink: Locator;
  public readonly wishlistLink: Locator;

  constructor(page: Page) {
    super(page, page.locator('.header'));
    this.loginLink = this.root.locator('.ico-login');
    this.registerLink = this.root.locator('.ico-register');
    this.logoutLink = this.root.locator('.ico-logout');
    this.myAccountLink = this.root.locator('.header-links .account').first();
    this.shoppingCartLink = this.root.locator('.ico-cart');
    this.wishlistLink = this.root.locator('.ico-wishlist');
  }

  public async clickLogin(): Promise<void> {
    logger.info('HeaderComponent: Clicking login link');
    await this.loginLink.click();
  }

  public async clickRegister(): Promise<void> {
    logger.info('HeaderComponent: Clicking register link');
    await this.registerLink.click();
  }

  public async clickLogout(): Promise<void> {
    logger.info('HeaderComponent: Clicking logout link');
    await this.logoutLink.click();
  }

  public async clickShoppingCart(): Promise<void> {
    logger.info('HeaderComponent: Clicking shopping cart link');
    await this.shoppingCartLink.click();
  }

  public async clickWishlist(): Promise<void> {
    logger.info('HeaderComponent: Clicking wishlist link');
    await this.wishlistLink.click();
  }

  public async clickMyAccount(): Promise<void> {
    logger.info('HeaderComponent: Clicking my account link');
    await this.myAccountLink.click();
  }

  /**
   * Retrieves the customer name/email displayed in the header when logged in.
   */
  public async getCustomerName(): Promise<string> {
    logger.debug('HeaderComponent: Retrieving customer name/email text');
    return await this.myAccountLink.innerText();
  }

  /**
   * Evaluates if a user is currently logged in by checking the visibility of the logout link.
   */
  public async isUserLoggedIn(): Promise<boolean> {
    logger.debug('HeaderComponent: Checking if user is logged in');
    return await this.logoutLink.isVisible();
  }
}
export default HeaderComponent;
