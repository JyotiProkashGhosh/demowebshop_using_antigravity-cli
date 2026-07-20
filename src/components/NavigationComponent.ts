import { Page } from 'playwright';
import { BaseComponent } from './base-component';
import { HeaderComponent } from './HeaderComponent';
import { logger } from '../logger/logger';
import { config } from '../config/environment';

/**
 * NavigationComponent orchestrates page-level navigation flows, delegating to
 * the HeaderComponent clicks or executing direct Page URL redirections.
 */
export class NavigationComponent extends BaseComponent {
  private readonly header: HeaderComponent;

  constructor(page: Page) {
    // Scopes to body for general page level coordinates
    super(page, page.locator('body'));
    this.header = new HeaderComponent(page);
  }

  /**
   * Navigates directly to the home page URL.
   */
  public async navigateToHome(): Promise<void> {
    logger.info('NavigationComponent: Navigating to Home Page');
    await this.page.goto(config.baseUrl);
  }

  /**
   * Navigates directly to the home page URL (alias for navigateToHome).
   */
  public async navigateHome(): Promise<void> {
    await this.navigateToHome();
  }

  /**
   * Navigates to the Login page via the header.
   */
  public async navigateToLogin(): Promise<void> {
    logger.info('NavigationComponent: Navigating to Login Page via Header');
    await this.header.clickLogin();
  }

  /**
   * Navigates to the Register page via the header.
   */
  public async navigateToRegister(): Promise<void> {
    logger.info('NavigationComponent: Navigating to Register Page via Header');
    await this.header.clickRegister();
  }

  /**
   * Navigates to the Shopping Cart page via the header.
   */
  public async navigateToCart(): Promise<void> {
    logger.info('NavigationComponent: Navigating to Cart Page via Header');
    await this.header.clickShoppingCart();
  }

  /**
   * Navigates to the Wishlist page via the header.
   */
  public async navigateToWishlist(): Promise<void> {
    logger.info('NavigationComponent: Navigating to Wishlist Page via Header');
    await this.header.clickWishlist();
  }
}
export default NavigationComponent;
