import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../fixtures/custom-world';
import { WishlistPage } from '../../pages/WishlistPage';

// Import JSON test data
import * as wishlistProducts from '../../data/wishlist-products.json';
import * as products from '../../data/products.json';
import * as cartProducts from '../../data/cart-products.json';

const productsRecord = products as Record<string, { name: string }>;
const cartProductsRecord = cartProducts as Record<string, { name: string }>;
const wishlistProductsRecord = wishlistProducts as Record<
  string,
  { key: string; name: string; urlPath: string; price: number }
>;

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

When('the user navigates directly to the Wishlist page', async function (this: CustomWorld) {
  const wishlistPage = this.pageFactory!.getPage(WishlistPage);
  await wishlistPage.open();
});

When('the user removes product {string} from wishlist', async function (this: CustomWorld, productKey: string) {
  const wishlistPage = this.pageFactory!.getPage(WishlistPage);
  const productName = resolveProductName(productKey);
  await wishlistPage.removeProduct(productName);
});

When('the user moves product {string} from wishlist to cart', async function (this: CustomWorld, productKey: string) {
  const wishlistPage = this.pageFactory!.getPage(WishlistPage);
  const productName = resolveProductName(productKey);
  await wishlistPage.moveToCart(productName);
});

When(
  'the user updates product {string} quantity to {string} in wishlist',
  async function (this: CustomWorld, productKey: string, qtyStr: string) {
    const wishlistPage = this.pageFactory!.getPage(WishlistPage);
    const productName = resolveProductName(productKey);
    const qty = parseInt(qtyStr, 10) || 0;
    await wishlistPage.updateQuantity(productName, qty);
  }
);

Then('the wishlist count should be updated to {int}', async function (this: CustomWorld, expectedCount: number) {
  const wishlistPage = this.pageFactory!.getPage(WishlistPage);
  const actualCount = await wishlistPage.getWishlistCount();
  expect(actualCount).toBe(expectedCount);
});

Then('the wishlist should be empty', async function (this: CustomWorld) {
  const wishlistPage = this.pageFactory!.getPage(WishlistPage);
  const empty = await wishlistPage.isWishlistEmpty();
  expect(empty).toBe(true);
});

Then('the user should be able to retrieve a valid wishlist share link', async function (this: CustomWorld) {
  const wishlistPage = this.pageFactory!.getPage(WishlistPage);
  const link = await wishlistPage.shareWishlist();
  expect(link).toContain('/wishlist/');
  this.scenarioContext.set('wishlistShareLink', link);
});

Then("navigating to the share link should display the user's shared wishlist page", async function (this: CustomWorld) {
  const link = this.scenarioContext.get('wishlistShareLink') as string;
  expect(link).toBeDefined();
  await this.page!.goto(link);
  const wishlistPage = this.pageFactory!.getPage(WishlistPage);
  const empty = await wishlistPage.isWishlistEmpty();
  expect(empty).toBe(false);
});
