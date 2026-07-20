import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { SearchCriteria } from '../models/SearchCriteria';
import { logger } from '../logger/logger';

/**
 * SearchComponent encapsulates interactions on the search results form
 * including standard search fields and advanced search options.
 */
export class SearchComponent extends BaseComponent {
  // Main inputs
  public readonly searchInput: Locator;
  public readonly searchButton: Locator;

  // Advanced search options
  public readonly advancedSearchCheckbox: Locator;
  public readonly categorySelect: Locator;
  public readonly searchSubcategoriesCheckbox: Locator;
  public readonly manufacturerSelect: Locator;
  public readonly priceFromInput: Locator;
  public readonly priceToInput: Locator;
  public readonly searchInDescriptionCheckbox: Locator;

  constructor(page: Page) {
    // Scopes to the search page form or page-body
    super(page, page.locator('.search-input, .page.search-page'));

    this.searchInput = this.root.locator('#Q');
    this.searchButton = this.root.locator('.search-button');

    this.advancedSearchCheckbox = this.root.locator('#As');
    this.categorySelect = this.root.locator('#Cid');
    this.searchSubcategoriesCheckbox = this.root.locator('#Isc');
    this.manufacturerSelect = this.root.locator('#Mid');
    this.priceFromInput = this.root.locator('#Pf');
    this.priceToInput = this.root.locator('#Pt');
    this.searchInDescriptionCheckbox = this.root.locator('#Sid');
  }

  /**
   * Enters keyword and executes search.
   */
  public async search(keyword: string): Promise<void> {
    logger.info(`SearchComponent: Entering keyword: ${keyword}`);
    await this.searchInput.fill(keyword);
    await this.clickSearch();
  }

  /**
   * Clicks the Search button.
   */
  public async clickSearch(): Promise<void> {
    logger.info('SearchComponent: Clicking Search button');
    await this.searchButton.click();
  }

  /**
   * Enables or disables advanced search options.
   */
  public async toggleAdvancedSearch(enable: boolean): Promise<void> {
    logger.info(`SearchComponent: Toggling advanced search to: ${enable}`);
    const isChecked = await this.advancedSearchCheckbox.isChecked();
    if (isChecked !== enable) {
      await this.advancedSearchCheckbox.click();
    }
  }

  /**
   * Fills advanced search options.
   */
  public async fillAdvancedSearch(criteria: SearchCriteria): Promise<void> {
    logger.info('SearchComponent: Filling advanced search criteria');
    await this.toggleAdvancedSearch(true);

    if (criteria.categoryId !== undefined) {
      logger.debug(`SearchComponent: Selecting category ID: ${criteria.categoryId}`);
      await this.categorySelect.selectOption(criteria.categoryId);
    }

    if (criteria.searchSubcategories !== undefined) {
      const isChecked = await this.searchSubcategoriesCheckbox.isChecked();
      if (isChecked !== criteria.searchSubcategories) {
        await this.searchSubcategoriesCheckbox.click();
      }
    }

    if (criteria.manufacturerId !== undefined) {
      logger.debug(`SearchComponent: Selecting manufacturer ID: ${criteria.manufacturerId}`);
      await this.manufacturerSelect.selectOption(criteria.manufacturerId);
    }

    if (criteria.priceFrom !== undefined) {
      await this.priceFromInput.fill(criteria.priceFrom);
    }

    if (criteria.priceTo !== undefined) {
      await this.priceToInput.fill(criteria.priceTo);
    }

    if (criteria.searchInDescription !== undefined) {
      const isChecked = await this.searchInDescriptionCheckbox.isChecked();
      if (isChecked !== criteria.searchInDescription) {
        await this.searchInDescriptionCheckbox.click();
      }
    }
  }
}
export default SearchComponent;
