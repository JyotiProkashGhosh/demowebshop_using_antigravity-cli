import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { logger } from '../logger/logger';

/**
 * ReviewSummaryComponent handles user ratings summary and reviews listing links.
 */
export class ReviewSummaryComponent extends BaseComponent {
  public readonly reviewCountLink: Locator;
  public readonly ratingBox: Locator;

  constructor(page: Page) {
    // Scopes to product review links block
    super(page, page.locator('.product-reviews-overview'));

    this.reviewCountLink = this.root.locator('a[href*="/productreviews/"]');
    this.ratingBox = this.root.locator('.product-rating-box .rating div');
  }

  /**
   * Retrieves total reviews count.
   */
  public async getReviewCount(): Promise<number> {
    const isVisible = await this.reviewCountLink.isVisible();
    if (!isVisible) return 0;
    const text = await this.reviewCountLink.innerText();
    const clean = text.replace(/[^0-9]/g, '');
    return clean ? parseInt(clean, 10) : 0;
  }

  /**
   * Clicks the reviews count link to open reviews page.
   */
  public async clickReviewsLink(): Promise<void> {
    logger.info('ReviewSummaryComponent: Clicking reviews link');
    await this.reviewCountLink.click();
  }

  /**
   * Retrieves rating percentage value (e.g. 80%).
   */
  public async getRatingPercentage(): Promise<number> {
    const isVisible = await this.ratingBox.isVisible();
    if (!isVisible) return 0;
    const style = await this.ratingBox.getAttribute('style');
    if (style && style.includes('width')) {
      const match = style.match(/width:\s*(\d+)%/i);
      return match ? parseInt(match[1], 10) : 0;
    }
    return 0;
  }
}
export default ReviewSummaryComponent;
