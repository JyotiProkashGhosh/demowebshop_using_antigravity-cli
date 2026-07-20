import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../fixtures/custom-world';
import { CompareProductsPage } from '../../pages/CompareProductsPage';
import { CompareProductFlow } from '../../flows/CompareProductFlow';
import { AssertionHelper } from '../../utils/assertion.helper';

// Import JSON test data
import * as products from '../../data/products.json';

const productsRecord = products as Record<string, { name: string; urlPath: string }>;

When('the user compares products with keys:', async function (this: CustomWorld, dataTable) {
  const flow = new CompareProductFlow(this.page!, this.pageFactory!);
  const keys: string[] = dataTable.raw().map((row: string[]) => row[0]);
  const paths = keys.map((k) => productsRecord[k]?.urlPath ?? k);
  await flow.compareProducts(paths);
});

When(
  'the user removes product {string} from comparison list',
  async function (this: CustomWorld, productNameKey: string) {
    const flow = new CompareProductFlow(this.page!, this.pageFactory!);
    const name = productsRecord[productNameKey]?.name ?? productNameKey;
    await flow.removeComparedProducts(name);
  }
);

When('the user clears comparison list on compare page', async function (this: CustomWorld) {
  const comparePage = this.pageFactory!.getPage(CompareProductsPage);
  await comparePage.clearCompareList();
});

Then('the comparison list should contain products:', async function (this: CustomWorld, dataTable) {
  const comparePage = this.pageFactory!.getPage(CompareProductsPage);
  const keys: string[] = dataTable.raw().map((row: string[]) => row[0]);
  const expectedNames = keys.map((k) => productsRecord[k]?.name ?? k);
  const actualNames = await comparePage.getComparedProductNames();
  for (const name of expectedNames) {
    expect(actualNames).toContain(name);
  }
});

Then('the comparison grid table should not be visible', async function (this: CustomWorld) {
  const comparePage = this.pageFactory!.getPage(CompareProductsPage);
  await AssertionHelper.verifyHidden(comparePage.comparisonTable);
});
