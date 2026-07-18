import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';

/**
 * FooterComponent represents the persistent global footer of the application.
 */
export class FooterComponent extends BaseComponent {
  public readonly sitemapLink: Locator;
  public readonly shippingReturnsLink: Locator;
  public readonly privacyNoticeLink: Locator;
  public readonly conditionsOfUseLink: Locator;
  public readonly aboutUsLink: Locator;
  public readonly contactUsLink: Locator;

  constructor(page: Page) {
    // Scopes to the global footer block
    super(page, page.locator('.footer'));

    this.sitemapLink = this.root.locator('a[href="/sitemap"]');
    this.shippingReturnsLink = this.root.locator('a[href="/shipping-returns"]');
    this.privacyNoticeLink = this.root.locator('a[href="/privacy-notice"]');
    this.conditionsOfUseLink = this.root.locator('a[href="/conditions-of-use"]');
    this.aboutUsLink = this.root.locator('a[href="/about-us"]');
    this.contactUsLink = this.root.locator('a[href="/contactus"]');
  }
}
