import { Page, Locator, Response } from 'playwright';
import { BasePage } from './base-page';
import { CategoryMenuComponent } from '../components/CategoryMenuComponent';
import { HeaderComponent } from '../components/HeaderComponent';
import { ProductCardComponent } from '../components/ProductCardComponent';
import { logger } from '../logger/logger';

/**
 * HomePage encapsulates actions and locators on the main index URL page.
 */
export class HomePage extends BasePage {
  public readonly categoryMenu: CategoryMenuComponent;
  public readonly header: HeaderComponent;
  public readonly searchInput: Locator;
  public readonly searchButton: Locator;
  public readonly featuredProductCards: Locator;

  constructor(page: Page) {
    super(page);
    this.categoryMenu = new CategoryMenuComponent(page);
    this.header = new HeaderComponent(page);

    // Top-right header search box using user-facing locators
    this.searchInput = this.page.getByPlaceholder('Search store', { exact: false }).or(this.page.locator('#small-searchterms'));
    this.searchButton = this.page.getByRole('button', { name: /search/i }).or(this.page.locator('.search-box-button'));

    this.featuredProductCards = this.page.locator(
      '.home-page-product-grid .product-item, .home-page-product-grid .item-box'
    );
  }

  /**
   * Opens the Home page.
   */
  public override async open(url = '/'): Promise<Response | null> {
    logger.info('HomePage: Opening Home page');
    return await super.open(url);
  }

  /**
   * Executes a search query from the header search bar.
   */
  public async searchFromHeader(keyword: string): Promise<void> {
    logger.info(`HomePage: Executing header search for keyword: ${keyword}`);
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  /**
   * Gets list of featured product summaries on home page.
   */
  public async getFeaturedProductsCount(): Promise<number> {
    return await this.featuredProductCards.count();
  }

  /**
   * Opens the details of the first featured product.
   */
  public async clickFirstFeaturedProduct(): Promise<void> {
    logger.info('HomePage: Clicking first featured product');
    const firstProduct = new ProductCardComponent(this.page, this.featuredProductCards.first());
    await firstProduct.openDetails();
  }
}
export default HomePage;
