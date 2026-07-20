import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../fixtures/custom-world';
import { CategoryPage } from '../../pages/CategoryPage';
import { ManufacturerPage } from '../../pages/ManufacturerPage';
import { CatalogPage } from '../../pages/CatalogPage';
import { CatalogFlow } from '../../flows/CatalogFlow';
import { AssertionHelper } from '../../utils/assertion.helper';

// Import JSON test data
import * as categories from '../../data/categories.json';
import * as manufacturers from '../../data/manufacturers.json';
import * as products from '../../data/products.json';

const categoriesRecord = categories as Record<string, { name: string; path: string }>;
const manufacturersRecord = manufacturers as Record<string, { name: string; path: string }>;
const productsRecord = products as Record<string, { name: string; category?: string; price: number }>;

Given('the user navigates to category {string}', async function (this: CustomWorld, categoryKey: string) {
  const flow = new CatalogFlow(this.page!, this.pageFactory!);
  const path = categoriesRecord[categoryKey]?.path ?? `/${categoryKey}`;
  await flow.browseCategory(path);
});

Given('the user navigates to manufacturer {string}', async function (this: CustomWorld, manufacturerKey: string) {
  const flow = new CatalogFlow(this.page!, this.pageFactory!);
  const path = manufacturersRecord[manufacturerKey]?.path ?? `/${manufacturerKey}`;
  await flow.browseManufacturer(path);
});

Given('the user navigates to the all manufacturers directory', async function (this: CustomWorld) {
  const manufacturerPage = this.pageFactory!.getPage(ManufacturerPage);
  await manufacturerPage.openAllManufacturers();
});

When('the user sorts products by option {string}', async function (this: CustomWorld, option: string) {
  const flow = new CatalogFlow(this.page!, this.pageFactory!);
  await flow.sortProducts(option);
});

When('the user selects page size {int}', async function (this: CustomWorld, size: number) {
  const categoryPage = this.pageFactory!.getPage(CategoryPage);
  await categoryPage.sortComponent.selectPageSize(size);
});

When('the user filters products by price range {string}', async function (this: CustomWorld, filterText: string) {
  const flow = new CatalogFlow(this.page!, this.pageFactory!);
  await flow.filterCatalog(filterText);
});

When('the user clears active filters', async function (this: CustomWorld) {
  const flow = new CatalogFlow(this.page!, this.pageFactory!);
  await flow.clearFilters();
});

When('the user navigates listing to page {string}', async function (this: CustomWorld, pageNumber: string) {
  const flow = new CatalogFlow(this.page!, this.pageFactory!);
  await flow.navigatePages(pageNumber);
});

When('the user clicks next page link', async function (this: CustomWorld) {
  const categoryPage = this.pageFactory!.getPage(CategoryPage);
  await categoryPage.goToNextPage();
});

When('the user clicks previous page link', async function (this: CustomWorld) {
  const categoryPage = this.pageFactory!.getPage(CategoryPage);
  await categoryPage.goToPreviousPage();
});

When('the user adds products to the comparison list:', async function (this: CustomWorld, dataTable) {
  const flow = new CatalogFlow(this.page!, this.pageFactory!);
  const productKeys: string[] = dataTable.raw().map((row: string[]) => row[0]);
  const productNames = productKeys.map((k) => productsRecord[k]?.name ?? k);
  await flow.addProductsToCompare(productNames);
});

When('the user opens compared products page', async function (this: CustomWorld) {
  const catalogPage = this.pageFactory!.getPage(CatalogPage);
  await catalogPage.openCompareProducts();
});

When('the user clears comparison list', async function (this: CustomWorld) {
  const catalogPage = this.pageFactory!.getPage(CatalogPage);
  await catalogPage.clearCompareList();
});

When('the user clicks breadcrumb step {string}', async function (this: CustomWorld, stepName: string) {
  const catalogPage = this.pageFactory!.getPage(CatalogPage);
  await catalogPage.breadcrumb.clickStep(stepName);
});

Then('the category title should be {string}', async function (this: CustomWorld, expectedTitle: string) {
  const categoryPage = this.pageFactory!.getPage(CategoryPage);
  const actualTitle = await categoryPage.getCategoryTitle();
  expect(actualTitle.trim().toLowerCase()).toBe(expectedTitle.toLowerCase());
});

Then('the manufacturer title should be {string}', async function (this: CustomWorld, expectedTitle: string) {
  const manufacturerPage = this.pageFactory!.getPage(ManufacturerPage);
  const actualTitle = await manufacturerPage.getManufacturerTitle();
  expect(actualTitle.trim().toLowerCase()).toBe(expectedTitle.toLowerCase());
});

Then('the visible products count should be at least {int}', async function (this: CustomWorld, minCount: number) {
  const categoryPage = this.pageFactory!.getPage(CategoryPage);
  const count = await categoryPage.getProductCount();
  expect(count).toBeGreaterThanOrEqual(minCount);
});

Then('the products should be sorted by price low to high', async function (this: CustomWorld) {
  const categoryPage = this.pageFactory!.getPage(CategoryPage);
  const products = await categoryPage.getCategoryProducts();
  const prices = products.map((p) => p.price ?? 0);

  // Verify prices are ascending
  for (let i = 0; i < prices.length - 1; i++) {
    expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
  }
});

Then('the products should be sorted by price high to low', async function (this: CustomWorld) {
  const categoryPage = this.pageFactory!.getPage(CategoryPage);
  const products = await categoryPage.getCategoryProducts();
  const prices = products.map((p) => p.price ?? 0);

  // Verify prices are descending
  for (let i = 0; i < prices.length - 1; i++) {
    expect(prices[i]).toBeGreaterThanOrEqual(prices[i + 1]);
  }
});

Then('the products should be sorted alphabetically A-Z', async function (this: CustomWorld) {
  const categoryPage = this.pageFactory!.getPage(CategoryPage);
  const products = await categoryPage.getCategoryProducts();
  const names = products.map((p) => p.name.toLowerCase());

  for (let i = 0; i < names.length - 1; i++) {
    expect(names[i].localeCompare(names[i + 1])).toBeLessThanOrEqual(0);
  }
});

Then('the active page number in pagination should be {int}', async function (this: CustomWorld, expectedPage: number) {
  const categoryPage = this.pageFactory!.getPage(CategoryPage);
  const currentPage = await categoryPage.pagination.getCurrentPageNumber();
  expect(currentPage).toBe(expectedPage);
});

Then('the following products should be visible in comparison list:', async function (this: CustomWorld, dataTable) {
  const catalogPage = this.pageFactory!.getPage(CatalogPage);
  const productKeys: string[] = dataTable.raw().map((row: string[]) => row[0]);
  const expectedNames = productKeys.map((k) => productsRecord[k]?.name ?? k);
  const actualNames = await catalogPage.getComparedProductNames();

  for (const name of expectedNames) {
    expect(actualNames).toContain(name);
  }
});

Then('the comparison grid should not be visible', async function (this: CustomWorld) {
  const catalogPage = this.pageFactory!.getPage(CatalogPage);
  await AssertionHelper.verifyHidden(catalogPage.comparisonTable);
});

Then('the breadcrumb trail should be:', async function (this: CustomWorld, dataTable) {
  const catalogPage = this.pageFactory!.getPage(CatalogPage);
  const expectedTrail: string[] = dataTable.raw().map((row: string[]) => row[0]);
  const actualTrail = await catalogPage.breadcrumb.getTrail();

  expect(actualTrail).toEqual(expectedTrail);
});
