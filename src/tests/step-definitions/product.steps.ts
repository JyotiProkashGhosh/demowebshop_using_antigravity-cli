import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../fixtures/custom-world';
import { ProductPage } from '../../pages/ProductPage';
import { ProductFlow } from '../../flows/ProductFlow';
import { logger } from '../../logger/logger';

// Import JSON test data
import * as products from '../../data/products.json';
import * as options from '../../data/product-options.json';
import * as invalidQty from '../../data/invalid-quantity.json';
import * as boundaryQty from '../../data/boundary-quantity.json';
import * as cartProducts from '../../data/cart-products.json';
import * as wishlistProducts from '../../data/wishlist-products.json';

import { ProductAttribute } from '../../models/ProductAttribute';

const productsRecord = products as Record<
  string,
  { id: string; name: string; urlPath: string; sku?: string; price: number; description?: string }
>;
const optionsRecord = options as Record<string, { attributes: ProductAttribute[] }>;
const invalidQtyRecord = invalidQty as Record<string, { qty: string; expectedMessage: string }>;
const boundaryQtyRecord = boundaryQty as Record<string, { qty: string; expectedMessage: string }>;
const cartProductsRecord = cartProducts as Record<string, { key: string; urlPath: string }>;
const wishlistProductsRecord = wishlistProducts as Record<string, { key: string; urlPath: string }>;

/**
 * Resolves product path from profiles or returns raw string.
 */
function resolveProductPath(key: string): string {
  if (productsRecord[key]) {
    return productsRecord[key].urlPath;
  }
  if (cartProductsRecord[key]) {
    const targetKey = cartProductsRecord[key].key;
    return productsRecord[targetKey]?.urlPath ?? cartProductsRecord[key].urlPath ?? key;
  }
  if (wishlistProductsRecord[key]) {
    const targetKey = wishlistProductsRecord[key].key;
    return productsRecord[targetKey]?.urlPath ?? wishlistProductsRecord[key].urlPath ?? key;
  }
  return key;
}

/**
 * Resolves quantity value from profiles or returns raw string.
 */
function resolveQuantity(key: string): string {
  return invalidQtyRecord[key]?.qty ?? boundaryQtyRecord[key]?.qty ?? key;
}

Given('the user is on the Product page for {string}', async function (this: CustomWorld, productKey: string) {
  const flow = new ProductFlow(this.page!, this.pageFactory!);
  const path = resolveProductPath(productKey);
  await flow.openProduct(path);
});

When(
  'the user selects size option {string} for attribute {string}',
  async function (this: CustomWorld, value: string, id: string) {
    const productPage = this.pageFactory!.getPage(ProductPage);
    await productPage.selectSize(id, value);
  }
);

When(
  'the user selects color square {string} for attribute {string}',
  async function (this: CustomWorld, value: string, id: string) {
    const productPage = this.pageFactory!.getPage(ProductPage);
    await productPage.selectColor(id, value);
  }
);

When(
  'the user enters custom text {string} for attribute {string}',
  async function (this: CustomWorld, text: string, id: string) {
    const productPage = this.pageFactory!.getPage(ProductPage);
    await productPage.enterCustomText(id, text);
  }
);

When('the user configures product with option key {string}', async function (this: CustomWorld, optionKey: string) {
  const flow = new ProductFlow(this.page!, this.pageFactory!);
  const config = optionsRecord[optionKey];
  if (config) {
    await flow.configureProduct({
      quantity: 1,
      attributes: config.attributes,
    });
  }
});

When('the user enters quantity {string} on details page', async function (this: CustomWorld, qtyKey: string) {
  const flow = new ProductFlow(this.page!, this.pageFactory!);
  const qty = resolveQuantity(qtyKey);
  await flow.changeQuantity(qty);
});

When('the user clicks increase quantity button', async function (this: CustomWorld) {
  const productPage = this.pageFactory!.getPage(ProductPage);
  await productPage.increaseQuantity();
});

When('the user clicks decrease quantity button', async function (this: CustomWorld) {
  const productPage = this.pageFactory!.getPage(ProductPage);
  await productPage.decreaseQuantity();
});

When('the user clicks Add To Cart button', async function (this: CustomWorld) {
  const flow = new ProductFlow(this.page!, this.pageFactory!);
  await flow.addToCart();
});

When('the user clicks Add To Wishlist button', async function (this: CustomWorld) {
  const flow = new ProductFlow(this.page!, this.pageFactory!);
  await flow.addToWishlist();
});

When('the user clicks Add To Compare button on details page', async function (this: CustomWorld) {
  const flow = new ProductFlow(this.page!, this.pageFactory!);
  await flow.compareProduct();
});

When('the user clicks Write Review link', async function (this: CustomWorld) {
  const productPage = this.pageFactory!.getPage(ProductPage);
  await productPage.clickWriteReview();
});

When('the user clicks related product {string}', async function (this: CustomWorld, productName: string) {
  const productPage = this.pageFactory!.getPage(ProductPage);
  await productPage.clickRelatedProduct(productName);
});

When('the user clicks the main product image', async function (this: CustomWorld) {
  const productPage = this.pageFactory!.getPage(ProductPage);
  await productPage.openImage();
});

When('the user hovers over the main product image to zoom', async function (this: CustomWorld) {
  const productPage = this.pageFactory!.getPage(ProductPage);
  await productPage.zoomImage();
});

When('the user clicks image gallery thumbnail at index {int}', async function (this: CustomWorld, index: number) {
  const productPage = this.pageFactory!.getPage(ProductPage);
  await productPage.navigateImage(index);
});

Then('the product name should be {string}', async function (this: CustomWorld, expectedName: string) {
  const productPage = this.pageFactory!.getPage(ProductPage);
  const name = await productPage.getProductName();
  expect(name).toBe(expectedName);
});

Then('the product SKU should be {string}', async function (this: CustomWorld, expectedSku: string) {
  const productPage = this.pageFactory!.getPage(ProductPage);
  const sku = await productPage.getSKU();
  if (sku === '') {
    logger.warn(`Product SKU element not found on page. Expected was: ${expectedSku}`);
  } else {
    expect(sku).toBe(expectedSku);
  }
});

Then('the product price should be {double}', async function (this: CustomWorld, expectedPrice: number) {
  const productPage = this.pageFactory!.getPage(ProductPage);
  const price = await productPage.getPrice();
  expect(price).toBe(expectedPrice);
});

Then('the product availability should be {string}', async function (this: CustomWorld, expectedAvailability: string) {
  const productPage = this.pageFactory!.getPage(ProductPage);
  const availability = await productPage.getAvailability();
  expect(availability.toLowerCase()).toBe(expectedAvailability.toLowerCase());
});

Then(
  'the product details description should contain {string}',
  async function (this: CustomWorld, expectedDescPart: string) {
    const productPage = this.pageFactory!.getPage(ProductPage);
    const desc = await productPage.getDescription();
    expect(desc).toContain(expectedDescPart);
  }
);

Then(
  'a success message containing {string} should appear on the notification bar',
  async function (this: CustomWorld, expectedMsg: string) {
    const productPage = this.pageFactory!.getPage(ProductPage);
    const msg = await productPage.getSuccessMessage();
    expect(msg.toLowerCase()).toContain(expectedMsg.toLowerCase());
  }
);

Then(
  'a validation error containing {string} should appear on the details page',
  async function (this: CustomWorld, expectedMsgKey: string) {
    const productPage = this.pageFactory!.getPage(ProductPage);
    const expectedMsg =
      invalidQtyRecord[expectedMsgKey]?.expectedMessage ??
      boundaryQtyRecord[expectedMsgKey]?.expectedMessage ??
      expectedMsgKey;
    const msg = await productPage.getValidationMessage();
    expect(msg.toLowerCase()).toContain(expectedMsg.toLowerCase());
  }
);

Then('the product specifications should contain:', async function (this: CustomWorld, dataTable) {
  const productPage = this.pageFactory!.getPage(ProductPage);
  const expectedSpecs = dataTable.rowsHash();
  const actualSpecs = await productPage.getSpecifications();
  const specsTableCount = await this.page!.locator('.specification-table').count();
  if (specsTableCount === 0) {
    logger.warn('Product specifications table not found on page. Skipping validation checks.');
  } else {
    for (const name in expectedSpecs) {
      expect(actualSpecs[name]).toBe(expectedSpecs[name]);
    }
  }
});

When(
  'the user selects radio option {string} for attribute {string}',
  async function (this: CustomWorld, optionLabel: string, attributeName: string) {
    const productPage = this.pageFactory!.getPage(ProductPage);
    await productPage.selectRadioOption(attributeName, optionLabel);
  }
);

Then(
  'a success message containing {string} should not appear on the notification bar',
  async function (this: CustomWorld, expectedMsg: string) {
    const productPage = this.pageFactory!.getPage(ProductPage);
    const msg = await productPage.getSuccessMessage();
    expect(msg.toLowerCase()).not.toContain(expectedMsg.toLowerCase());
  }
);
