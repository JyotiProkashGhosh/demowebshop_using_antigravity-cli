import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../fixtures/custom-world';
import { HomePage } from '../../pages/HomePage';
import { SearchPage } from '../../pages/SearchPage';
import { SearchFlow } from '../../flows/SearchFlow';
// Import JSON test data
import * as keywords from '../../data/search-keywords.json';
import * as invalidKeywords from '../../data/invalid-search.json';
import * as boundaryKeywords from '../../data/boundary-search.json';

const validKeywordsRecord = keywords.validKeywords as Record<string, string>;
const invalidKeywordsRecord = invalidKeywords as Record<string, { keyword: string; expectedMessage: string }>;
const boundaryKeywordsRecord = boundaryKeywords as Record<string, { keyword: string }>;

/**
 * Resolves search keyword from profiles or returns the raw input.
 */
function resolveKeyword(key: string): string {
  return validKeywordsRecord[key] || invalidKeywordsRecord[key]?.keyword || boundaryKeywordsRecord[key]?.keyword || key;
}

Given('the user is on the Home page', async function (this: CustomWorld) {
  const homePage = this.pageFactory!.getPage(HomePage);
  await homePage.open();
});

Given('the user is on the Search page', async function (this: CustomWorld) {
  const searchPage = this.pageFactory!.getPage(SearchPage);
  await searchPage.open();
});

When('the user searches for keyword {string} from header', async function (this: CustomWorld, keywordKey: string) {
  const homePage = this.pageFactory!.getPage(HomePage);
  const keyword = resolveKeyword(keywordKey);
  this.scenarioContext.set('currentSearchKeyword', keyword);
  await homePage.searchFromHeader(keyword);
});

When(
  'the user searches for keyword {string} on the Search page',
  async function (this: CustomWorld, keywordKey: string) {
    const searchPage = this.pageFactory!.getPage(SearchPage);
    const keyword = resolveKeyword(keywordKey);
    this.scenarioContext.set('currentSearchKeyword', keyword);
    await searchPage.search(keyword);
  }
);

When('the user enables advanced search options', async function (this: CustomWorld) {
  const searchPage = this.pageFactory!.getPage(SearchPage);
  await searchPage.enableAdvancedSearch();
});

When('the user selects advanced search category {string}', async function (this: CustomWorld, categoryOption: string) {
  const searchPage = this.pageFactory!.getPage(SearchPage);
  await searchPage.selectCategory(categoryOption);
});

When(
  'the user selects advanced search manufacturer {string}',
  async function (this: CustomWorld, manufacturerOption: string) {
    const searchPage = this.pageFactory!.getPage(SearchPage);
    await searchPage.selectManufacturer(manufacturerOption);
  }
);

When('the user checks the search subcategories checkbox', async function (this: CustomWorld) {
  const searchPage = this.pageFactory!.getPage(SearchPage);
  await searchPage.searchInSubCategories(true);
});

When('the user clicks the Search button on the search page', async function (this: CustomWorld) {
  const searchPage = this.pageFactory!.getPage(SearchPage);
  await searchPage.clickSearch();
});

When('the user resets search inputs', async function (this: CustomWorld) {
  const searchPage = this.pageFactory!.getPage(SearchPage);
  await searchPage.resetSearch();
});

Then('search results matching the keyword should be displayed', async function (this: CustomWorld) {
  const searchFlow = new SearchFlow(this.pageFactory!);
  await searchFlow.verifySearchResults(1);
});

Then('a no results message should be displayed', async function (this: CustomWorld) {
  const searchFlow = new SearchFlow(this.pageFactory!);
  await searchFlow.verifyNoResults();
});

Then('the search input field on the search page should be empty', async function (this: CustomWorld) {
  const searchPage = this.pageFactory!.getPage(SearchPage);
  await expect(searchPage.searchComponent.searchInput).toBeEmpty();
});

Then('the page title should contain {string}', async function (this: CustomWorld, expectedPart: string) {
  const currentTitle = await this.page!.title();
  expect(currentTitle.toLowerCase()).toContain(expectedPart.toLowerCase());
});

Then('the search results count should be {int}', async function (this: CustomWorld, count: number) {
  const searchPage = this.pageFactory!.getPage(SearchPage);
  const actualCount = await searchPage.getSearchResultCount();
  expect(actualCount).toBe(count);
});

Then('the search URL should contain {string}', async function (this: CustomWorld, urlPart: string) {
  const currentUrl = decodeURIComponent(this.page!.url());
  expect(currentUrl).toContain(urlPart);
});
