import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';
import * as invalidUsers from '../../../data/invalid-users.json';

test.describe('Authentication Functionality @smoke @auth', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open('/login');
  });

  test('should show validation message for invalid credentials', async () => {
    await loginPage.login(invalidUsers.invalidPassword.email, invalidUsers.invalidPassword.password);

    await expect(loginPage.validationSummary).toBeVisible();
    await expect(loginPage.validationSummary).toContainText('The credentials provided are incorrect');
  });

  test('should navigate to registration page via Register button', async ({ page }) => {
    await loginPage.registerButton.click();
    await expect(page).toHaveURL(/.*\/register/);
  });

  test('should navigate to forgot password page', async ({ page }) => {
    await loginPage.forgotPasswordLink.click();
    await expect(page).toHaveURL(/.*\/passwordrecovery/);
  });
});
