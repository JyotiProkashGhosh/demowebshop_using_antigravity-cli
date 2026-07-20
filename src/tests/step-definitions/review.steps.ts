import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../fixtures/custom-world';
import { ProductReviewPage } from '../../pages/ProductReviewPage';
import { ProductReviewFlow } from '../../flows/ProductReviewFlow';

// Import JSON test data
import * as reviews from '../../data/product-reviews.json';

const reviewsRecord = reviews as Record<
  string,
  { title: string; text: string; rating: number; expectedMessage?: string }
>;

Given(
  'the user navigates directly to the review page for product {string}',
  async function (this: CustomWorld, productId: string) {
    const reviewPage = this.pageFactory!.getPage(ProductReviewPage);
    await reviewPage.openReview(productId);
  }
);

When('the user writes a review with key {string}', async function (this: CustomWorld, reviewKey: string) {
  const flow = new ProductReviewFlow(this.page!, this.pageFactory!);
  const review = reviewsRecord[reviewKey];
  if (review) {
    await flow.writeReview({
      title: review.title,
      text: review.text,
      rating: review.rating,
    });
  }
});

When(
  'the user submits a review with title {string} and text {string} and rating {int}',
  async function (this: CustomWorld, title: string, text: string, rating: number) {
    const reviewPage = this.pageFactory!.getPage(ProductReviewPage);
    await reviewPage.submitReview({ title, text, rating });
  }
);

Then('the review should be submitted successfully', async function (this: CustomWorld) {
  const reviewPage = this.pageFactory!.getPage(ProductReviewPage);
  const msg = await reviewPage.getSuccessMessage();
  expect(msg.toLowerCase()).toContain('product review is successfully added');
});

Then(
  'a review validation error containing {string} should appear on the reviews page',
  async function (this: CustomWorld, expectedMsgKey: string) {
    const reviewPage = this.pageFactory!.getPage(ProductReviewPage);
    const expectedMsg = reviewsRecord[expectedMsgKey]?.expectedMessage ?? expectedMsgKey;
    const msg = await reviewPage.getErrorMessage();
    expect(msg.toLowerCase()).toContain(expectedMsg.toLowerCase());
  }
);

Then('the review should not be submitted successfully', async function (this: CustomWorld) {
  const reviewPage = this.pageFactory!.getPage(ProductReviewPage);
  const isSuccessVisible = await reviewPage.successMessage.isVisible();
  if (isSuccessVisible) {
    const msg = await reviewPage.getSuccessMessage();
    expect(msg.toLowerCase()).not.toContain('product review is successfully added');
  }
});
