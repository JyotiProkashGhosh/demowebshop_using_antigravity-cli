import { test, expect } from '@playwright/test';
import { RegisterPage } from '../../../pages/RegisterPage';
import { faker } from '@faker-js/faker';

test.describe('User Registration Suite @regression @auth', () => {
  let registerPage: RegisterPage;

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    await registerPage.open('/register');
  });

  test('should register a new user successfully', async () => {
    const newUser = {
      gender: 'Male' as const,
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      password: 'Password123!',
      confirmPassword: 'Password123!',
    };

    await registerPage.register(newUser);

    // Web-first assertion
    await expect(registerPage.successResultText).toBeVisible();
    await expect(registerPage.successResultText).toContainText('Your registration completed');
  });

  test('should display field validation errors when submitting empty form', async () => {
    await registerPage.formComponent.registerButton.click();

    await expect(registerPage.formComponent.firstNameValidationError).toContainText('First name is required.');
    await expect(registerPage.formComponent.lastNameValidationError).toContainText('Last name is required.');
    await expect(registerPage.formComponent.emailValidationError).toContainText('Email is required.');
    await expect(registerPage.formComponent.passwordValidationError).toContainText('Password is required.');
  });
});
