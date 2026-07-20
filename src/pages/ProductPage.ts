import { Page, Locator, Response } from 'playwright';
import { BasePage } from './base-page';
import { ProductInfoComponent } from '../components/ProductInfoComponent';
import { ProductGalleryComponent } from '../components/ProductGalleryComponent';
import { QuantityComponent } from '../components/QuantityComponent';
import { AttributeComponent } from '../components/AttributeComponent';
import { PriceComponent } from '../components/PriceComponent';
import { ReviewSummaryComponent } from '../components/ReviewSummaryComponent';
import { RelatedProductsComponent } from '../components/RelatedProductsComponent';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import { logger } from '../logger/logger';

/**
 * ProductPage encapsulates product details pages actions and components.
 */
export class ProductPage extends BasePage {
  public readonly infoComponent: ProductInfoComponent;
  public readonly galleryComponent: ProductGalleryComponent;
  public readonly quantityComponent: QuantityComponent;
  public readonly attributeComponent: AttributeComponent;
  public readonly priceComponent: PriceComponent;
  public readonly reviewSummaryComponent: ReviewSummaryComponent;
  public readonly relatedProductsComponent: RelatedProductsComponent;
  public readonly breadcrumb: BreadcrumbComponent;

  // Actions locators
  public readonly addToCartButton: Locator;
  public readonly addToWishlistButton: Locator;
  public readonly compareButton: Locator;
  public readonly emailFriendButton: Locator;
  public readonly writeReviewLink: Locator;

  // Messages locators
  public readonly successNotificationBar: Locator;
  public readonly validationMessageBlock: Locator;

  constructor(page: Page) {
    super(page);
    this.infoComponent = new ProductInfoComponent(page);
    this.galleryComponent = new ProductGalleryComponent(page);
    this.quantityComponent = new QuantityComponent(page);
    this.attributeComponent = new AttributeComponent(page);
    this.priceComponent = new PriceComponent(page);
    this.reviewSummaryComponent = new ReviewSummaryComponent(page);
    this.relatedProductsComponent = new RelatedProductsComponent(page);
    this.breadcrumb = new BreadcrumbComponent(page);

    const mainProductContainer = this.page.locator('.product-essential, #product-details-form');

    this.addToCartButton = mainProductContainer
      .getByRole('button', { name: /add to cart/i })
      .or(mainProductContainer.locator('.add-to-cart-button, input[id^="add-to-cart-button-"]'))
      .first();

    this.addToWishlistButton = mainProductContainer
      .getByRole('button', { name: /add to wishlist/i })
      .or(mainProductContainer.locator('.add-to-wishlist-button, input[id^="add-to-wishlist-button-"]'))
      .first();

    this.compareButton = mainProductContainer
      .getByRole('button', { name: /add to compare|compare/i })
      .or(mainProductContainer.locator('.add-to-compare-list-button'))
      .first();

    this.emailFriendButton = mainProductContainer
      .getByRole('button', { name: /email a friend/i })
      .or(mainProductContainer.locator('.email-a-friend-button'))
      .first();

    this.writeReviewLink = mainProductContainer
      .getByRole('link', { name: /write a review|add your review|review\(s\)/i })
      .or(this.page.locator('a[href*="/productreviews/"]'))
      .first();

    this.successNotificationBar = this.page.locator('#bar-notification, .bar-notification.success, .bar-notification');
    this.validationMessageBlock = this.page.getByRole('alert').or(this.page.locator(
      '.message-error, .validation-summary-errors, .field-validation-error, #bar-notification.error p, #bar-notification.error .content, #bar-notification.error'
    ));
  }

  /**
   * Navigates directly to any product details URL.
   */
  public async openProduct(path: string): Promise<Response | null> {
    logger.info(`ProductPage: Navigating to product: ${path}`);
    return await this.open(path);
  }

  public async getProductName(): Promise<string> {
    return await this.infoComponent.getName();
  }

  public async getSKU(): Promise<string> {
    return await this.infoComponent.getSku();
  }

  public async getPrice(): Promise<number> {
    return await this.priceComponent.getActualPrice();
  }

  public async getOldPrice(): Promise<number> {
    return await this.priceComponent.getOldPrice();
  }

  public async getAvailability(): Promise<string> {
    return await this.infoComponent.getAvailability();
  }

  public async getManufacturer(): Promise<string> {
    return await this.infoComponent.getManufacturer();
  }

  public async getCategory(): Promise<string> {
    // Falls back to breadcrumb leaf category if there's no manufacturer category
    const trail = await this.breadcrumb.getTrail();
    return trail.length > 1 ? trail[trail.length - 1] : '';
  }

  public async getDescription(): Promise<string> {
    return await this.infoComponent.getFullDescription();
  }

  public async getSpecifications(): Promise<Record<string, string>> {
    return await this.infoComponent.getSpecifications();
  }

  public async selectSize(attributeIdOrLabel: string, sizeOption: string): Promise<void> {
    await this.attributeComponent.selectDropdown(attributeIdOrLabel, sizeOption);
  }

  public async selectColor(attributeIdOrLabel: string, colorOption: string): Promise<void> {
    await this.attributeComponent.selectColorSquare(attributeIdOrLabel, colorOption);
  }

  public async selectRadioOption(attributeIdOrLabel: string, radioOption: string): Promise<void> {
    await this.attributeComponent.selectRadioOption(attributeIdOrLabel, radioOption);
  }

  public async selectCheckbox(attributeIdOrLabel: string, checkboxOption: string, check = true): Promise<void> {
    await this.attributeComponent.selectCheckbox(attributeIdOrLabel, checkboxOption, check);
  }

  public async selectAttributeDropdown(attributeIdOrLabel: string, option: string): Promise<void> {
    await this.attributeComponent.selectDropdown(attributeIdOrLabel, option);
  }

  public async enterCustomText(attributeIdOrLabel: string, text: string): Promise<void> {
    await this.attributeComponent.fillCustomText(attributeIdOrLabel, text);
  }

  public async setQuantity(qty: number | string): Promise<void> {
    await this.quantityComponent.setQuantity(qty);
  }

  public async enterQuantity(qty: number | string): Promise<void> {
    await this.setQuantity(qty);
  }

  public async increaseQuantity(): Promise<void> {
    await this.quantityComponent.increment();
  }

  public async decreaseQuantity(): Promise<void> {
    await this.quantityComponent.decrement();
  }

  public async clickAddToCart(): Promise<void> {
    logger.info('ProductPage: Clicking Add To Cart button');
    await this.addToCartButton.click();
    try {
      await this.page.locator('#bar-notification').waitFor({ state: 'visible', timeout: 5000 });
    } catch {
      // Ignored
    }
  }

  public async clickAddToWishlist(): Promise<void> {
    logger.info('ProductPage: Clicking Add To Wishlist button');
    await this.addToWishlistButton.click();
    try {
      await this.page.locator('#bar-notification').waitFor({ state: 'visible', timeout: 5000 });
    } catch {
      // Ignored
    }
  }

  public async clickCompare(): Promise<void> {
    logger.info('ProductPage: Clicking Add To Compare button');
    await this.compareButton.click();
  }

  public async clickEmailFriend(): Promise<void> {
    logger.info('ProductPage: Clicking Email Friend button');
    await this.emailFriendButton.click();
  }

  public async clickWriteReview(): Promise<void> {
    logger.info('ProductPage: Clicking Write Review link');
    // Clicking reviews count link or direct write reviews link
    const isVisible = await this.writeReviewLink.isVisible();
    if (isVisible) {
      await this.writeReviewLink.first().click();
    } else {
      // Fallback: click write review directly via url
      const url = this.page.url();
      const parts = url.split('/');
      const slug = parts[parts.length - 1];
      if (slug) {
        await this.page.goto(`/productreviews/${slug}`);
      }
    }
  }

  public async clickRelatedProduct(nameOrIndex: string | number): Promise<void> {
    if (typeof nameOrIndex === 'number') {
      await this.relatedProductsComponent.clickProduct(nameOrIndex);
    } else {
      await this.relatedProductsComponent.clickProductByName(nameOrIndex);
    }
  }

  public async openImage(): Promise<void> {
    await this.galleryComponent.clickMainImage();
  }

  public async zoomImage(): Promise<void> {
    // Visual check trigger zoom
    await this.galleryComponent.mainImage.hover();
  }

  public async navigateImage(index: number): Promise<void> {
    await this.galleryComponent.clickThumbnail(index);
  }

  /**
   * Retrieves green success notification message text (e.g. "added to cart").
   */
  public async getSuccessMessage(): Promise<string> {
    try {
      await this.successNotificationBar.waitFor({ state: 'visible', timeout: 5000 });
      return (await this.successNotificationBar.locator('p, .content').innerText()).trim();
    } catch {
      return '';
    }
  }

  /**
   * Retrieves warning or validation error message text.
   */
  public async getValidationMessage(): Promise<string> {
    try {
      const errorBar = this.page.locator('#bar-notification.error, .bar-notification.error');
      const staticMsg = this.page.locator('.message-error, .validation-summary-errors, .field-validation-error');

      await Promise.race([
        errorBar.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {}),
        staticMsg
          .first()
          .waitFor({ state: 'visible', timeout: 5000 })
          .catch(() => {}),
      ]);

      if (await errorBar.isVisible()) {
        return (await errorBar.innerText()).trim();
      }
      if (await staticMsg.first().isVisible()) {
        const count = await staticMsg.count();
        let combinedText = '';
        for (let i = 0; i < count; i++) {
          combinedText += ' ' + (await staticMsg.nth(i).innerText());
        }
        return combinedText.trim();
      }
      return '';
    } catch {
      return '';
    }
  }
}
export default ProductPage;
