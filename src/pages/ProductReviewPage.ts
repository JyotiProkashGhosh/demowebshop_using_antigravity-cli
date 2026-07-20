import { Page, Locator, Response } from 'playwright';
import { BasePage } from './base-page';
import { ProductReview } from '../models/ProductReview';
import { logger } from '../logger/logger';

/**
 * ProductReviewPage encapsulates write review actions and comments lists.
 */
export class ProductReviewPage extends BasePage {
  public readonly reviewTitleInput: Locator;
  public readonly reviewTextInput: Locator;
  public readonly submitButton: Locator;
  public readonly successMessage: Locator;
  public readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.reviewTitleInput = this.page.getByLabel('Review title:', { exact: false }).or(this.page.locator('#AddProductReview_Title'));
    this.reviewTextInput = this.page.getByLabel('Review text:', { exact: false }).or(this.page.locator('#AddProductReview_ReviewText'));
    this.submitButton = this.page.getByRole('button', { name: /submit review/i }).or(this.page.locator('input[name="add-review"], .write-product-review-button'));
    this.successMessage = this.page.getByText('Product review is successfully added', { exact: false }).or(this.page.locator('.page-body > .result, .page-body div.result, .result').first());
    this.errorMessage = this.page.getByRole('alert').or(this.page
      .locator('.validation-summary-errors li, .field-validation-error, .message-error')
      .filter({ hasText: /[a-zA-Z]+/ }));
  }

  /**
   * Directly opens the write reviews page for a product ID or slug.
   */
  public async openReview(productIdOrSlug: string): Promise<Response | null> {
    logger.info(`ProductReviewPage: Opening reviews page for: ${productIdOrSlug}`);
    return await this.open(`/productreviews/${productIdOrSlug}`);
  }

  /**
   * Sets the rating stars radio button (1 to 5).
   */
  public async selectRating(rating: number): Promise<void> {
    logger.info(`ProductReviewPage: Selecting rating stars: ${rating}`);
    // NopCommerce rating radios: addproductrating_1, addproductrating_2...
    const ratingRadio = this.page.locator(`input[type="radio"][id="addproductrating_${rating}"]`);
    await ratingRadio.click();
  }

  /**
   * Fills and submits a new product review.
   */
  public async submitReview(review: ProductReview): Promise<void> {
    logger.info(`ProductReviewPage: Filling review with title: ${review.title}`);
    await this.reviewTitleInput.fill(review.title);
    await this.reviewTextInput.fill(review.text);
    await this.selectRating(review.rating);
    await this.submitButton.click();
  }

  /**
   * Retrieves success text after submitting a valid review.
   */
  public async getSuccessMessage(): Promise<string> {
    try {
      await this.successMessage.waitFor({ state: 'visible', timeout: 5000 });
      return (await this.successMessage.innerText()).trim();
    } catch {
      return '';
    }
  }

  /**
   * Retrieves error messages if fields are blank or invalid.
   */
  public async getErrorMessage(): Promise<string> {
    try {
      await this.errorMessage.first().waitFor({ state: 'visible', timeout: 5000 });
      const count = await this.errorMessage.count();
      let combinedText = '';
      for (let i = 0; i < count; i++) {
        combinedText += ' ' + (await this.errorMessage.nth(i).innerText());
      }
      return combinedText.trim();
    } catch {
      return '';
    }
  }
}
export default ProductReviewPage;
