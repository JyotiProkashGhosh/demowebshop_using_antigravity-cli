import { Page, Locator, Response } from '@playwright/test';
import { BasePage } from './base-page';
import { logger } from '../logger/logger';

/**
 * LoginPage encapsulates locators and interactions for the `/login` route.
 * Follows Playwright best practices:
 * - Uses resilient accessibility locators (getByLabel, getByRole).
 * - Avoids over-abstracted wrapper calls.
 */
export class LoginPage extends BasePage {
  // Accessible Locators
  public readonly emailInput: Locator;
  public readonly passwordInput: Locator;
  public readonly rememberMeCheckbox: Locator;
  public readonly loginButton: Locator;
  public readonly logoutLink: Locator;
  public readonly registerButton: Locator;
  public readonly forgotPasswordLink: Locator;
  public readonly continueButton: Locator;

  // Validation messages & profile elements
  public readonly validationSummary: Locator;
  public readonly emailValidationError: Locator;
  public readonly passwordValidationError: Locator;
  public readonly loggedInCustomerLink: Locator;

  constructor(page: Page) {
    super(page);

    // Form inputs using resilient accessibility locators
    this.emailInput = page.getByLabel('Email', { exact: false }).or(page.getByRole('textbox', { name: /email/i }));
    this.passwordInput = page.getByLabel('Password', { exact: false }).or(page.getByRole('textbox', { name: /password/i }));
    this.rememberMeCheckbox = page.getByLabel('Remember me?').or(page.getByRole('checkbox', { name: /remember me/i }));

    // Submits & Navigations using accessible roles
    this.loginButton = page.getByRole('button', { name: 'Log in' });
    this.logoutLink = page.getByRole('link', { name: 'Log out' });
    this.registerButton = page.getByRole('button', { name: 'Register' });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot password?' });
    this.continueButton = page.getByRole('button', { name: 'Continue' });

    // Validation targets & profile elements using user-facing text & role locators with fallback
    this.validationSummary = page.getByRole('alert').or(page.locator('.validation-summary-errors'));
    this.emailValidationError = page.getByText(/valid email|required/i).or(page.locator('[data-valmsg-for="Email"]'));
    this.passwordValidationError = page.locator('[data-valmsg-for="Password"]');
    this.loggedInCustomerLink = page.getByRole('link').filter({ hasText: /@/ }).first().or(page.locator('.header-links .account').first());
  }

  public override async open(url = '/login'): Promise<Response | null> {
    logger.info('LoginPage: Opening Login page');
    return await super.open(url);
  }

  public async login(email: string, password: string, rememberMe?: boolean): Promise<void> {
    logger.info(`LoginPage: Executing login for user: ${email}`);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    if (rememberMe !== undefined) {
      const isChecked = await this.rememberMeCheckbox.isChecked();
      if (isChecked !== rememberMe) {
        await this.rememberMeCheckbox.click();
      }
    }
    await this.loginButton.click();
  }

  public async enterEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  public async enterPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  public async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  public async clickLogout(): Promise<void> {
    await this.logoutLink.click();
  }

  public async clickRegister(): Promise<void> {
    await this.registerButton.click();
  }

  public async clickForgotPassword(): Promise<void> {
    await this.forgotPasswordLink.click();
  }

  public async clickContinue(): Promise<void> {
    await this.continueButton.click();
  }

  public async isLoginButtonVisible(): Promise<boolean> {
    return await this.loginButton.isVisible();
  }

  public async isLogoutVisible(): Promise<boolean> {
    return await this.logoutLink.isVisible();
  }

  public async getValidationMessage(): Promise<string> {
    return await this.validationSummary.innerText();
  }

  public async getEmailError(): Promise<string> {
    return await this.emailValidationError.innerText();
  }

  public async getPasswordError(): Promise<string> {
    return await this.passwordValidationError.innerText();
  }

  public async isLoggedIn(): Promise<boolean> {
    return await this.logoutLink.isVisible();
  }

  public async getLoggedInCustomer(): Promise<string> {
    return await this.loggedInCustomerLink.innerText();
  }
}
export default LoginPage;

