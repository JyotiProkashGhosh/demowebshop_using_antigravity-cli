import { test, expect } from '@playwright/test';

test.describe('Advanced Playwright Showcase: Visual Regression Testing @visual', () => {

  test('should verify homepage visual layout snapshot', async ({ page }) => {
    await page.goto('/');

    // Hide dynamic/unstable elements like live search input or banners before visual check
    await expect(page).toHaveScreenshot('homepage-layout-baseline.png', {
      maxDiffPixelRatio: 0.05,
      fullPage: true,
      mask: [page.locator('.header-selectors-wrapper')],
    });
  });
});
