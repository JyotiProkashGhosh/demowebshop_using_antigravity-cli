import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../fixtures/custom-world';
import { CartPage } from '../../pages/CartPage';
import { ShippingEstimatorComponent } from '../../components/ShippingEstimatorComponent';

// Import JSON test data
import * as shippingData from '../../data/shipping-data.json';

const shippingDataRecord = shippingData as Record<
  string,
  { country: string; state: string; zip: string; expectedMessage: string }
>;

When('the user estimates shipping for key {string}', async function (this: CustomWorld, shippingKey: string) {
  const cartPage = this.pageFactory!.getPage(CartPage);
  const data = shippingDataRecord[shippingKey];
  if (!data) {
    throw new Error(`ShippingData key "${shippingKey}" not found in shipping-data.json.`);
  }
  await cartPage.estimateShipping(data.country, data.state, data.zip);
});

Then(
  'the shipping estimator results should contain {string}',
  async function (this: CustomWorld, expectedMsgKey: string) {
    const estimatorComponent = new ShippingEstimatorComponent(this.page!);
    const expectedMsg = shippingDataRecord[expectedMsgKey]?.expectedMessage ?? expectedMsgKey;
    const results = await estimatorComponent.getEstimationResults();
    expect(results.toLowerCase()).toContain(expectedMsg.toLowerCase());
  }
);

Then('the cart shipping cost should be calculated in summary', async function (this: CustomWorld) {
  const cartPage = this.pageFactory!.getPage(CartPage);
  const cost = await cartPage.getShippingCost();
  expect(cost).toBeGreaterThanOrEqual(0);
});
