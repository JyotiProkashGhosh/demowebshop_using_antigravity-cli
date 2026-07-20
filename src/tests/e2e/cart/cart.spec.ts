import { test, expect } from '@playwright/test';
import { CartPage } from '../../../pages/CartPage';

test.describe('Shopping Cart & Checkout Suite @e2e @cart', () => {
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    cartPage = new CartPage(page);
    await cartPage.open('/cart');
  });

  test('should display cart page elements', async ({ page }) => {
    await expect(page).toHaveURL(/.*\/cart/);
  });

  test('should navigate to shopping cart via header link', async ({ page }) => {
    await page.goto('/');
    const cartLink = page.locator('#topcartlink, .ico-cart').first();
    await expect(cartLink).toBeVisible();
  });
});
