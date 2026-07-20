import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { logger } from '../logger/logger';

/**
 * PaginationComponent handles product listing navigation across multiple result pages.
 */
export class PaginationComponent extends BaseComponent {
  public readonly pagerContainer: Locator;
  public readonly nextPageLink: Locator;
  public readonly prevPageLink: Locator;
  public readonly individualPages: Locator;
  public readonly currentPageSpan: Locator;

  constructor(page: Page) {
    // Scopes to pagination pager
    super(page, page.locator('.pager'));

    this.pagerContainer = this.root;
    this.nextPageLink = this.root.locator('.next-page a');
    this.prevPageLink = this.root.locator('.previous-page a');
    this.individualPages = this.root
      .locator('.individual-page a, li a')
      .filter({ hasNotText: 'Next' })
      .filter({ hasNotText: 'Prev' });
    this.currentPageSpan = this.root.locator('li.current-page');
  }

  /**
   * Clicks Next page.
   */
  public async clickNext(): Promise<void> {
    logger.info('PaginationComponent: Navigating to Next Page');
    await this.nextPageLink.click();
  }

  /**
   * Clicks Previous page.
   */
  public async clickPrevious(): Promise<void> {
    logger.info('PaginationComponent: Navigating to Previous Page');
    await this.prevPageLink.click();
  }

  /**
   * Selects a page number link (e.g. "2").
   */
  public async selectPage(pageNumber: string | number): Promise<void> {
    logger.info(`PaginationComponent: Navigating directly to Page: ${pageNumber}`);
    const pageLink = this.root.locator('a', { hasText: pageNumber.toString() }).first();
    await pageLink.click();
  }

  /**
   * Returns current active page number.
   */
  public async getCurrentPageNumber(): Promise<number> {
    const isVisible = await this.currentPageSpan.isVisible();
    if (isVisible) {
      const text = await this.currentPageSpan.innerText();
      return parseInt(text.trim(), 10) || 1;
    }
    return 1;
  }

  /**
   * Checks if multiple pages exist.
   */
  public async hasPagination(): Promise<boolean> {
    return await this.pagerContainer.isVisible();
  }
}
export default PaginationComponent;
