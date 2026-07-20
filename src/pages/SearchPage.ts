import { Page, Locator, Response } from 'playwright';
import { BasePage } from './base-page';
import { SearchComponent } from '../components/SearchComponent';
import { ProductCardComponent } from '../components/ProductCardComponent';
import { SortComponent } from '../components/SortComponent';
import { ProductSummary } from '../models/ProductSummary';
import { logger } from '../logger/logger';

/**
 * SearchPage encapsulates locators and actions for the `/search` route
 * of the Demo Web Shop.
 */
export class SearchPage extends BasePage {
  public readonly searchComponent: SearchComponent;
  public readonly sortComponent: SortComponent;

  // Product elements
  public readonly productCards: Locator;
  public readonly noResultMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.searchComponent = new SearchComponent(page);
    this.sortComponent = new SortComponent(page);

    this.productCards = this.page.locator(
      '.search-results .product-item, .search-results .item-box, .product-grid .product-item, .product-grid .item-box'
    );
    this.noResultMessage = this.page.locator(
      '.search-results .no-result, .search-results .result, .search-results .warning'
    );
  }

  /**
   * Opens the Search page directly.
   */
  public override async open(url = '/search'): Promise<Response | null> {
    logger.info('SearchPage: Opening Search page');
    return await super.open(url);
  }

  /**
   * Performs standard search by entering keyword and clicking Search.
   */
  public async search(keyword: string): Promise<void> {
    await this.searchComponent.search(keyword);
  }

  /**
   * Clears the search text input.
   */
  public async clearSearch(): Promise<void> {
    logger.info('SearchPage: Clearing search query input');
    await this.searchComponent.searchInput.clear();
  }

  /**
   * Clicks the Search form submit button.
   */
  public async clickSearch(): Promise<void> {
    await this.searchComponent.clickSearch();
  }

  /**
   * Enables Advanced Search options checkbox.
   */
  public async enableAdvancedSearch(): Promise<void> {
    await this.searchComponent.toggleAdvancedSearch(true);
  }

  /**
   * Selects a category from Advanced search categories dropdown.
   */
  public async selectCategory(categoryIdOrLabel: string): Promise<void> {
    logger.info(`SearchPage: Selecting advanced search category: ${categoryIdOrLabel}`);
    await this.searchComponent.categorySelect.selectOption(categoryIdOrLabel);
  }

  /**
   * Selects a manufacturer from Advanced search manufacturers dropdown.
   */
  public async selectManufacturer(manufacturerIdOrLabel: string): Promise<void> {
    logger.info(`SearchPage: Selecting advanced search manufacturer: ${manufacturerIdOrLabel}`);
    await this.searchComponent.manufacturerSelect.selectOption(manufacturerIdOrLabel);
  }

  /**
   * Toggles "Automatically search sub categories" checkbox.
   */
  public async searchInSubCategories(enable = true): Promise<void> {
    logger.info(`SearchPage: Setting search in subcategories checkbox to: ${enable}`);
    const isChecked = await this.searchComponent.searchSubcategoriesCheckbox.isChecked();
    if (isChecked !== enable) {
      await this.searchComponent.searchSubcategoriesCheckbox.click();
    }
  }

  /**
   * Sort products by value/label option.
   */
  public async sortBy(option: string): Promise<void> {
    await this.sortComponent.selectOrderBy(option);
  }

  /**
   * Select View Mode (Grid or List).
   */
  public async changeView(mode: 'Grid' | 'List' | string): Promise<void> {
    await this.sortComponent.selectViewMode(mode);
  }

  /**
   * Collects details of all visible search result products.
   */
  public async getSearchResults(): Promise<ProductSummary[]> {
    logger.debug('SearchPage: Collecting product summaries from search result listing');
    const count = await this.getSearchResultCount();
    const results: ProductSummary[] = [];
    for (let i = 0; i < count; i++) {
      const card = new ProductCardComponent(this.page, this.productCards.nth(i));
      results.push(await card.getSummary());
    }
    return results;
  }

  /**
   * Gets search results item count.
   */
  public async getSearchResultCount(): Promise<number> {
    return await this.productCards.count();
  }

  /**
   * Checks if no results text is displayed.
   */
  public async isNoResultMessageDisplayed(): Promise<boolean> {
    logger.debug('SearchPage: Verifying No Results message visibility');
    const isVisible = await this.noResultMessage.isVisible();
    if (isVisible) {
      const text = await this.noResultMessage.innerText();
      const lower = text.toLowerCase();
      return (
        lower.includes('no products') ||
        lower.includes('no match') ||
        lower.includes('minimum length') ||
        lower.includes('matched')
      );
    }
    return false;
  }

  /**
   * Opens the first product details.
   */
  public async openFirstProduct(): Promise<void> {
    logger.info('SearchPage: Opening details of the first search result');
    if ((await this.getSearchResultCount()) > 0) {
      const firstProduct = new ProductCardComponent(this.page, this.productCards.first());
      await firstProduct.openDetails();
    } else {
      throw new Error('SearchPage: Cannot click first product because result list is empty.');
    }
  }

  /**
   * Opens product details matching exact name title.
   */
  public async openProduct(name: string): Promise<void> {
    logger.info(`SearchPage: Opening details for product name: ${name}`);
    const productLink = this.page
      .locator('.search-results .product-title a, .product-grid .product-title a', { hasText: name })
      .first();
    await productLink.click();
  }

  /**
   * Clears sidebar price filters if present.
   */
  public async clearFilters(): Promise<void> {
    logger.info('SearchPage: Resetting active filters');
    const removeFilterLink = this.page.locator('.remove-filter a');
    const isVisible = await removeFilterLink.isVisible();
    if (isVisible) {
      await removeFilterLink.click();
    }
  }

  /**
   * Resets advanced search fields and input box.
   */
  public async resetSearch(): Promise<void> {
    logger.info('SearchPage: Resetting search criteria forms');
    await this.clearSearch();
    const isAdvancedChecked = await this.searchComponent.advancedSearchCheckbox.isChecked();
    if (isAdvancedChecked) {
      await this.searchComponent.advancedSearchCheckbox.click();
    }
  }
}
export default SearchPage;
