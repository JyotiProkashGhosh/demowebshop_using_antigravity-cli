import { PageFactory } from '../pages/page-factory';
import { SearchPage } from '../pages/SearchPage';
import { SearchCriteria } from '../models/SearchCriteria';
import { logger } from '../logger/logger';

/**
 * SearchFlow coordinates multi-page user search operations.
 */
export class SearchFlow {
  private readonly pageFactory: PageFactory;

  constructor(pageFactory: PageFactory) {
    this.pageFactory = pageFactory;
  }

  /**
   * Performs standard search from Home Page or Search Page.
   */
  public async searchProduct(keyword: string): Promise<void> {
    logger.info(`SearchFlow: Executing search for keyword: ${keyword}`);
    const searchPage = this.pageFactory.getPage(SearchPage);
    await searchPage.open();
    await searchPage.search(keyword);
  }

  /**
   * Performs advanced search by filling criteria on the search page.
   */
  public async advancedSearch(criteria: SearchCriteria): Promise<void> {
    logger.info(`SearchFlow: Executing advanced search with keyword: ${criteria.keyword}`);
    const searchPage = this.pageFactory.getPage(SearchPage);
    await searchPage.open();
    await searchPage.searchComponent.fillAdvancedSearch(criteria);
    await searchPage.clickSearch();
  }

  /**
   * Search by category using advanced options.
   */
  public async searchByCategory(keyword: string, categoryIdOrLabel: string, searchSub = false): Promise<void> {
    logger.info(`SearchFlow: Searching keyword "${keyword}" in category: ${categoryIdOrLabel}`);
    await this.advancedSearch({
      keyword,
      categoryId: categoryIdOrLabel,
      searchSubcategories: searchSub,
    });
  }

  /**
   * Search by manufacturer using advanced options.
   */
  public async searchByManufacturer(keyword: string, manufacturerIdOrLabel: string): Promise<void> {
    logger.info(`SearchFlow: Searching keyword "${keyword}" by manufacturer: ${manufacturerIdOrLabel}`);
    await this.advancedSearch({
      keyword,
      manufacturerId: manufacturerIdOrLabel,
    });
  }

  /**
   * Asserts search returned products.
   */
  public async verifySearchResults(minCount = 1): Promise<void> {
    logger.info(`SearchFlow: Verifying search results has at least ${minCount} items`);
    const searchPage = this.pageFactory.getPage(SearchPage);
    const count = await searchPage.getSearchResultCount();

    logger.debug(`SearchFlow: Found ${count} search result products.`);
    if (count < minCount) {
      throw new Error(`SearchFlow: Expected at least ${minCount} search results but found ${count}`);
    }
  }

  /**
   * Asserts search page displays no results warning.
   */
  public async verifyNoResults(): Promise<void> {
    logger.info('SearchFlow: Verifying no results message is displayed');
    const searchPage = this.pageFactory.getPage(SearchPage);
    const isDisplayed = await searchPage.isNoResultMessageDisplayed();
    if (!isDisplayed) {
      throw new Error('SearchFlow: Expected "No Results" message to be displayed, but it was not visible.');
    }
  }
}
export default SearchFlow;
