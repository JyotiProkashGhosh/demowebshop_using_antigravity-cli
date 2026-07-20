import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { logger } from '../logger/logger';

/**
 * CategoryMenuComponent handles left sidebar category menu interactions.
 */
export class CategoryMenuComponent extends BaseComponent {
  public readonly categoriesHeader: Locator;
  public readonly booksLink: Locator;
  public readonly computersLink: Locator;
  public readonly electronicsLink: Locator;
  public readonly apparelLink: Locator;
  public readonly digitalDownloadsLink: Locator;
  public readonly jewelryLink: Locator;
  public readonly giftCardsLink: Locator;

  constructor(page: Page) {
    // Scopes to left side block navigation
    super(page, page.locator('.block-category-navigation, .header-menu'));

    this.categoriesHeader = this.root.locator('.title strong');
    this.booksLink = this.root.locator('a[href*="/books"]');
    this.computersLink = this.root.locator('a[href*="/computers"]');
    this.electronicsLink = this.root.locator('a[href*="/electronics"]');
    this.apparelLink = this.root.locator('a[href*="/apparel-shoes"]');
    this.digitalDownloadsLink = this.root.locator('a[href*="/digital-downloads"]');
    this.jewelryLink = this.root.locator('a[href*="/jewelry"]');
    this.giftCardsLink = this.root.locator('a[href*="/gift-cards"]');
  }

  public async clickBooks(): Promise<void> {
    logger.info('CategoryMenuComponent: Clicking Books category');
    await this.booksLink.first().click();
  }

  public async clickComputers(): Promise<void> {
    logger.info('CategoryMenuComponent: Clicking Computers category');
    await this.computersLink.first().click();
  }

  public async clickElectronics(): Promise<void> {
    logger.info('CategoryMenuComponent: Clicking Electronics category');
    await this.electronicsLink.first().click();
  }

  public async clickApparel(): Promise<void> {
    logger.info('CategoryMenuComponent: Clicking Apparel & Shoes category');
    await this.apparelLink.first().click();
  }

  public async clickDigitalDownloads(): Promise<void> {
    logger.info('CategoryMenuComponent: Clicking Digital Downloads category');
    await this.digitalDownloadsLink.first().click();
  }

  public async clickJewelry(): Promise<void> {
    logger.info('CategoryMenuComponent: Clicking Jewelry category');
    await this.jewelryLink.first().click();
  }

  public async clickGiftCards(): Promise<void> {
    logger.info('CategoryMenuComponent: Clicking Gift Cards category');
    await this.giftCardsLink.first().click();
  }

  /**
   * Click any category link matching standard names.
   */
  public async clickCategoryByName(name: string): Promise<void> {
    logger.info(`CategoryMenuComponent: Clicking category matching name: ${name}`);
    const normalized = name.toLowerCase();
    if (normalized.includes('book')) {
      await this.clickBooks();
    } else if (normalized.includes('computer')) {
      await this.clickComputers();
    } else if (normalized.includes('electron')) {
      await this.clickElectronics();
    } else if (normalized.includes('apparel') || normalized.includes('shoe')) {
      await this.clickApparel();
    } else if (normalized.includes('download')) {
      await this.clickDigitalDownloads();
    } else if (normalized.includes('jewel')) {
      await this.clickJewelry();
    } else if (normalized.includes('gift')) {
      await this.clickGiftCards();
    } else {
      throw new Error(`CategoryMenuComponent: Category name "${name}" not recognized.`);
    }
  }
}
export default CategoryMenuComponent;
