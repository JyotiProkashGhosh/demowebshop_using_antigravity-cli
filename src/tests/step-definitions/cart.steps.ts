import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../fixtures/custom-world';
import { CartPage } from '../../pages/CartPage';
import { MiniCartPage } from '../../pages/MiniCartPage';
import { MiniCartComponent } from '../../components/MiniCartComponent';
import { CartCheckoutFlow } from '../../flows/CartCheckoutFlow';

// Import JSON test data
import * as cartProducts from '../../data/cart-products.json';
import * as invalidCart from '../../data/invalid-cart-data.json';
import * as products from '../../data/products.json';
import * as wishlistProducts from '../../data/wishlist-products.json';

const productsRecord = products as Record<string, { name: string }>;
const cartProductsRecord = cartProducts as Record<
  string,
  { key: string; name: string; urlPath: string; price: number }
>;
const wishlistProductsRecord = wishlistProducts as Record<string, { name: string }>;
const invalidCartRecord = invalidCart as Record<string, { qty: string; expectedMessage: string }>;

function resolveProductName(key: string): string {
  if (productsRecord[key]) {
    return productsRecord[key].name;
  }
  if (cartProductsRecord[key]) {
    return cartProductsRecord[key].name;
  }
  if (wishlistProductsRecord[key]) {
    return wishlistProductsRecord[key].name;
  }
  return key;
}

When('the user navigates directly to the Shopping Cart page', async function (this: CustomWorld) {
  const cartPage = this.pageFactory!.getPage(CartPage);
  await cartPage.open();
});

When(
  'the user updates product {string} quantity to {string} in cart',
  async function (this: CustomWorld, productKey: string, qtyStr: string) {
    const cartPage = this.pageFactory!.getPage(CartPage);
    const productName = resolveProductName(productKey);
    const qty = parseInt(qtyStr, 10) || 0;
    await cartPage.updateQuantity(productName, qty);
  }
);

When(
  'the user increases product {string} quantity by {int} in cart',
  async function (this: CustomWorld, productKey: string, offset: number) {
    const cartPage = this.pageFactory!.getPage(CartPage);
    const productName = resolveProductName(productKey);
    await cartPage.increaseQuantity(productName, offset);
  }
);

When(
  'the user decreases product {string} quantity by {int} in cart',
  async function (this: CustomWorld, productKey: string, offset: number) {
    const cartPage = this.pageFactory!.getPage(CartPage);
    const productName = resolveProductName(productKey);
    await cartPage.decreaseQuantity(productName, offset);
  }
);

When('the user removes product {string} from shopping cart', async function (this: CustomWorld, productKey: string) {
  const cartPage = this.pageFactory!.getPage(CartPage);
  const productName = resolveProductName(productKey);
  await cartPage.removeProduct(productName);
});

When('the user clears the shopping cart', async function (this: CustomWorld) {
  const cartPage = this.pageFactory!.getPage(CartPage);
  await cartPage.clearCart();
});

When('the user clicks Continue Shopping button', async function (this: CustomWorld) {
  const cartPage = this.pageFactory!.getPage(CartPage);
  await cartPage.clickContinueShopping();
});

When('the user accepts terms of service', async function (this: CustomWorld) {
  const cartPage = this.pageFactory!.getPage(CartPage);
  await cartPage.acceptTerms();
});

When('the user clicks Proceed to Checkout', async function (this: CustomWorld) {
  const cartPage = this.pageFactory!.getPage(CartPage);
  await cartPage.clickCheckout();
});

When('the user hovers over top Shopping Cart flyout link', async function (this: CustomWorld) {
  const miniCartPage = this.pageFactory!.getPage(MiniCartPage);
  await miniCartPage.openMiniCart();
});

When('the user reloads the current page', async function (this: CustomWorld) {
  const checkoutFlow = new CartCheckoutFlow(this.page!, this.pageFactory!);
  await checkoutFlow.cartPersistence();
});

Then('the cart count should be updated to {int}', async function (this: CustomWorld, expectedCount: number) {
  const cartPage = this.pageFactory!.getPage(CartPage);
  const actualCount = await cartPage.getCartCount();
  expect(actualCount).toBe(expectedCount);
});

Then('the shopping cart page should list products:', async function (this: CustomWorld, dataTable) {
  const cartPage = this.pageFactory!.getPage(CartPage);
  const keys: string[] = dataTable.raw().map((row: string[]) => row[0]);
  const expectedNames = keys.map((k) => resolveProductName(k));

  const items = await cartPage.getCartItems();
  const actualNames = await Promise.all(items.map((i) => i.getProductName()));
  for (const name of expectedNames) {
    expect(actualNames.some((actual) => actual.toLowerCase().includes(name.toLowerCase()))).toBe(true);
  }
});

Then(
  'the shopping cart subtotal should be updated to {double}',
  async function (this: CustomWorld, expectedSubtotal: number) {
    const cartPage = this.pageFactory!.getPage(CartPage);
    const subtotal = await cartPage.getCartSubtotal();
    expect(subtotal).toBe(expectedSubtotal);
  }
);

Then('the shopping cart should be empty', async function (this: CustomWorld) {
  const cartPage = this.pageFactory!.getPage(CartPage);
  const empty = await cartPage.isCartEmpty();
  expect(empty).toBe(true);
});

Then(
  'the user should be redirected back to the previous shopping section or home page',
  async function (this: CustomWorld) {
    await this.page!.waitForURL(/.*demowebshop.tricentis.com.*/);
    const title = await this.page!.title();
    expect(title).toContain('Demo Web Shop');
  }
);

Then('the user should be redirected to the checkout billing address page', async function (this: CustomWorld) {
  await this.page!.waitForURL(/.*onepagecheckout.*/, { timeout: 10000 });
  const url = this.page!.url();
  expect(url).toContain('onepagecheckout');
});

Then(
  'a cart validation error containing {string} should appear on the cart page',
  async function (this: CustomWorld, expectedMsgKey: string) {
    const cartPage = this.pageFactory!.getPage(CartPage);
    const expectedMsg = invalidCartRecord[expectedMsgKey]?.expectedMessage ?? expectedMsgKey;
    const msg = await cartPage.getValidationMessage();
    expect(msg.toLowerCase()).toContain(expectedMsg.toLowerCase());
  }
);

Then(
  'the mini cart should contain product {string} with quantity {int}',
  async function (this: CustomWorld, productKey: string, expectedQty: number) {
    const miniCartPage = this.pageFactory!.getPage(MiniCartPage);
    const productName = resolveProductName(productKey);
    const items = await miniCartPage.getMiniCartItems();
    const item = items.find((i) => i.name.toLowerCase().includes(productName.toLowerCase()));
    expect(item).toBeDefined();
    expect(item!.quantity).toBe(expectedQty);
  }
);

Then(
  'the mini cart subtotal should be updated to {double}',
  async function (this: CustomWorld, expectedSubtotal: number) {
    const miniCartComponent = new MiniCartComponent(this.page!);
    const subtotal = await miniCartComponent.getSubtotal();
    expect(subtotal).toBe(expectedSubtotal);
  }
);
