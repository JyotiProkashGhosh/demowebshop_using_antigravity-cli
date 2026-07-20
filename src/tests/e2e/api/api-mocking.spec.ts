import { test, expect } from '@playwright/test';

test.describe('Advanced Playwright Showcase: Network Interception & API Mocking @advanced', () => {

  test('should mock backend API response via page.route', async ({ page }) => {
    // Intercept catalog search calls and fulfill with mocked JSON/HTML content
    await page.route('**/search*', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: `
          <html>
            <body>
              <div class="search-results">
                <h1 class="mocked-title">Playwright Mocked High-End Laptop</h1>
              </div>
            </body>
          </html>
        `,
      });
    });

    await page.goto('/search?q=laptop');
    await expect(page.getByText('Playwright Mocked High-End Laptop')).toBeVisible();
  });

  test('should verify direct API endpoint status using request context', async ({ request }) => {
    const response = await request.get('/cart');
    expect(response.status()).toBe(200);
  });
});
