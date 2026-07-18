import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';

/**
 * NavigationMenuComponent represents the main category navigation menu.
 */
export class NavigationMenuComponent extends BaseComponent {
  public readonly booksLink: Locator;
  public readonly computersLink: Locator;
  public readonly electronicsLink: Locator;
  public readonly apparelLink: Locator;
  public readonly downloadsLink: Locator;
  public readonly jewelryLink: Locator;
  public readonly giftCardsLink: Locator;

  constructor(page: Page) {
    // Scopes to the main navigation menu block
    super(page, page.locator('.header-menu'));

    this.booksLink = this.root.locator('ul.top-menu > li > a[href="/books"]');
    this.computersLink = this.root.locator('ul.top-menu > li > a[href="/computers"]');
    this.electronicsLink = this.root.locator('ul.top-menu > li > a[href="/electronics"]');
    this.apparelLink = this.root.locator('ul.top-menu > li > a[href="/apparel-shoes"]');
    this.downloadsLink = this.root.locator('ul.top-menu > li > a[href="/digital-downloads"]');
    this.jewelryLink = this.root.locator('ul.top-menu > li > a[href="/jewelry"]');
    this.giftCardsLink = this.root.locator('ul.top-menu > li > a[href="/gift-cards"]');
  }
}
