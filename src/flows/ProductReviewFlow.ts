import { Page } from 'playwright';
import { PageFactory } from '../pages/page-factory';
import { ProductPage } from '../pages/ProductPage';
import { ProductReviewPage } from '../pages/ProductReviewPage';
import { ProductReview } from '../models/ProductReview';
import { logger } from '../logger/logger';

/**
 * ProductReviewFlow coordinates writing and verifying product reviews.
 */
export class ProductReviewFlow {
  private readonly pageFactory: PageFactory;

  constructor(page: Page, pageFactory: PageFactory) {
    this.pageFactory = pageFactory;
    logger.debug(`ProductReviewFlow: Initialized on URL: ${page.url()}`);
  }

  /**
   * Triggers review page navigation from details page and submits a review.
   */
  public async writeReview(review: ProductReview): Promise<void> {
    logger.info('ProductReviewFlow: Starting write review flow');
    const productPage = this.pageFactory.getPage(ProductPage);
    await productPage.clickWriteReview();

    const reviewPage = this.pageFactory.getPage(ProductReviewPage);
    await reviewPage.submitReview(review);
  }
}
export default ProductReviewFlow;
