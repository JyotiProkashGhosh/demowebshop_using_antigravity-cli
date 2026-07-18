import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';

/**
 * HeaderComponent represents the persistent global header of the application.
 */
export class HeaderComponent extends BaseComponent {
  public readonly registerLink: Locator;
  public readonly loginLink: Locator;
  public readonly shoppingCartLink: Locator;
  public readonly wishlistLink: Locator;
  public readonly logo: Locator;

  constructor(page: Page) {
    // Scopes the component to the main header container element
    super(page, page.locator('.header'));

    this.registerLink = this.root.locator('.ico-register');
    this.loginLink = this.root.locator('.ico-login');
    this.shoppingCartLink = this.root.locator('.ico-cart');
    this.wishlistLink = this.root.locator('.ico-wishlist');
    this.logo = this.root.locator('.header-logo a');
  }
}
