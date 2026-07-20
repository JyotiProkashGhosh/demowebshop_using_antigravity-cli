import { test as setup, expect } from '@playwright/test';
import { config } from '../config/environment';

const authFile = 'playwright/.auth/user.json';

setup('authenticate user state', async ({ page }) => {
  const timestamp = Date.now();
  const email = `pw_user_${timestamp}@example.com`;
  const password = 'Password123!';

  // Navigate to Registration page to create & authenticate active session
  await page.goto(`${config.baseUrl}/register`);
  await page.getByLabel('Male', { exact: true }).check();
  await page.getByLabel('First name:', { exact: false }).fill('Playwright');
  await page.getByLabel('Last name:', { exact: false }).fill('Tester');
  await page.getByLabel('Email:', { exact: false }).fill(email);
  await page.getByLabel('Password:', { exact: true }).fill(password);
  await page.getByLabel('Confirm password:', { exact: false }).fill(password);
  await page.getByRole('button', { name: 'Register' }).click();

  // Verify successful authentication via result message or logout link
  await expect(page.getByText('Your registration completed')).toBeVisible({ timeout: 15_000 });

  // Save authenticated storage state to disk
  await page.context().storageState({ path: authFile });
});
