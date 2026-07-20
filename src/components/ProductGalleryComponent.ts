import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { logger } from '../logger/logger';

/**
 * ProductGalleryComponent handles product main images and lightbox galleries.
 */
export class ProductGalleryComponent extends BaseComponent {
  public readonly mainImage: Locator;
  public readonly mainImageAnchor: Locator;
  public readonly thumbnails: Locator;
  public readonly lightboxCloseButton: Locator;

  constructor(page: Page) {
    // Scopes to gallery container
    super(page, page.locator('.gallery, .product-essential .picture'));

    this.mainImage = this.root.locator('[id^="main-product-img-"], #main-product-img');
    this.mainImageAnchor = this.root.locator(
      '[id^="main-product-img-lightbox-anchor-"], a.lightbox-link, a[class*="lightbox"]'
    );
    this.thumbnails = this.root.locator('.picture-thumbs a, .picture-thumbs img');
    // Lightbox is usually global in body (e.g. jquery colorbox overlay)
    this.lightboxCloseButton = this.page.locator('#cboxClose, .lightbox-close, button.close');
  }

  /**
   * Gets source URL of main product image.
   */
  public async getMainImageUrl(): Promise<string> {
    return (await this.mainImage.getAttribute('src')) || '';
  }

  /**
   * Clicks main image to trigger zoom/lightbox.
   */
  public async clickMainImage(): Promise<void> {
    logger.info('ProductGalleryComponent: Clicking main product image');
    await this.mainImage.click();
  }

  /**
   * Clicks thumbnail image at index.
   */
  public async clickThumbnail(index: number): Promise<void> {
    logger.info(`ProductGalleryComponent: Clicking thumbnail at index: ${index}`);
    await this.thumbnails.nth(index).click();
  }

  /**
   * Gets total thumbnails count.
   */
  public async getThumbnailsCount(): Promise<number> {
    return await this.thumbnails.count();
  }

  /**
   * Closes the active lightbox.
   */
  public async closeLightbox(): Promise<void> {
    logger.info('ProductGalleryComponent: Closing lightbox overlay');
    await this.lightboxCloseButton.click();
  }
}
export default ProductGalleryComponent;
