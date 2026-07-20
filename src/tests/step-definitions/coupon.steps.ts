import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../fixtures/custom-world';
import { CartPage } from '../../pages/CartPage';
import { CouponComponent } from '../../components/CouponComponent';
import { GiftCardComponent } from '../../components/GiftCardComponent';

// Import JSON test data
import * as couponData from '../../data/coupon-data.json';
import * as giftcardData from '../../data/giftcards.json';

const couponDataRecord = couponData as Record<string, { code: string; expectedMessage: string }>;
const giftcardDataRecord = giftcardData as Record<string, { code: string; expectedMessage: string }>;

When('the user applies coupon code key {string} in cart', async function (this: CustomWorld, couponKey: string) {
  const cartPage = this.pageFactory!.getPage(CartPage);
  const code = couponDataRecord[couponKey]?.code ?? couponKey;
  await cartPage.applyCoupon(code);
});

When('the user applies coupon code {string} in cart', async function (this: CustomWorld, code: string) {
  const cartPage = this.pageFactory!.getPage(CartPage);
  await cartPage.applyCoupon(code);
});

When('the user applies gift card code key {string} in cart', async function (this: CustomWorld, gcKey: string) {
  const cartPage = this.pageFactory!.getPage(CartPage);
  const code = giftcardDataRecord[gcKey]?.code ?? gcKey;
  await cartPage.applyGiftCard(code);
});

When('the user applies gift card code {string} in cart', async function (this: CustomWorld, code: string) {
  const cartPage = this.pageFactory!.getPage(CartPage);
  await cartPage.applyGiftCard(code);
});

Then(
  'a coupon validation message containing {string} should appear on the cart page',
  async function (this: CustomWorld, expectedMsgKey: string) {
    const couponComponent = new CouponComponent(this.page!);
    const expectedMsg = couponDataRecord[expectedMsgKey]?.expectedMessage ?? expectedMsgKey;
    const msg = await couponComponent.getMessage();
    expect(msg.toLowerCase()).toContain(expectedMsg.toLowerCase());
  }
);

Then(
  'a gift card validation message containing {string} should appear on the cart page',
  async function (this: CustomWorld, expectedMsgKey: string) {
    const giftCardComponent = new GiftCardComponent(this.page!);
    const expectedMsg = giftcardDataRecord[expectedMsgKey]?.expectedMessage ?? expectedMsgKey;
    const msg = await giftCardComponent.getMessage();
    expect(msg.toLowerCase()).toContain(expectedMsg.toLowerCase());
  }
);
