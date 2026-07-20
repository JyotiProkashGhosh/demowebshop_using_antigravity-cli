import { Page, Locator, Response } from 'playwright';
import { BasePage } from './base-page';
import { logger } from '../logger/logger';

/**
 * LoginPage encapsulates locators and interactions for the `/login` route
 * of the Demo Web Shop. In accordance with enterprise POM rules:
 * - It contains zero assertions.
 * - It does not handle validation logic directly.
 * - It utilizes base class wrappers for action safety and logging.
 */
export class LoginPage extends BasePage {
  // Input fields
  public readonly emailInput: Locator;
  public readonly passwordInput: Locator;
  public readonly rememberMeCheckbox: Locator;

  // Buttons & Links
  public readonly loginButton: Locator;
  public readonly logoutLink: Locator;
  public readonly registerButton: Locator;
  public readonly forgotPasswordLink: Locator;
  public readonly continueButton: Locator;

  // Validation messages
  public readonly validationSummary: Locator;
  public readonly emailValidationError: Locator;
  public readonly passwordValidationError: Locator;

  // Logged-in context elements
  public readonly loggedInCustomerLink: Locator;

  constructor(page: Page) {
    super(page);

    // Form inputs
    this.emailInput = this.page.locator('#Email');
    this.passwordInput = this.page.locator('#Password');
    this.rememberMeCheckbox = this.page.locator('#RememberMe');

    // Submits & Navigations
    this.loginButton = this.page.locator('.login-button');
    this.logoutLink = this.page.locator('.ico-logout');
    this.registerButton = this.page.locator('.register-button');
    this.forgotPasswordLink = this.page.locator('.forgot-password a');
    this.continueButton = this.page.locator('.register-next-step-button, .register-continue-button');

    // Validation targets
    this.validationSummary = this.page.locator('.validation-summary-errors');
    this.emailValidationError = this.page.locator('[data-valmsg-for="Email"]');
    this.passwordValidationError = this.page.locator('[data-valmsg-for="Password"]');

    // Profile target
    this.loggedInCustomerLink = this.page.locator('.header-links .account').first();
  }

  /**
   * Opens the login page directly.
   */
  public override async open(url = '/login'): Promise<Response | null> {
    logger.info('LoginPage: Opening Login page');
    return await super.open(url);
  }

  /**
   * Enters email, password, and submits the form.
   */
  public async login(email: string, password: string, rememberMe?: boolean): Promise<void> {
    logger.info(`LoginPage: Executing login for user: ${email}`);
    await this.enterEmail(email);
    await this.enterPassword(password);
    if (rememberMe !== undefined) {
      const isChecked = await this.rememberMeCheckbox.isChecked();
      if (isChecked !== rememberMe) {
        logger.debug(`LoginPage: Setting Remember Me checkbox to: ${rememberMe}`);
        await this.rememberMeCheckbox.click();
      }
    }
    await this.clickLogin();
  }

  public async enterEmail(email: string): Promise<void> {
    logger.debug('LoginPage: Entering email address');
    await this.fill(this.emailInput, email);
  }

  public async enterPassword(password: string): Promise<void> {
    logger.debug('LoginPage: Entering password');
    await this.fill(this.passwordInput, password);
  }

  public async clickLogin(): Promise<void> {
    logger.debug('LoginPage: Clicking login button');
    await this.click(this.loginButton);
  }

  public async clickLogout(): Promise<void> {
    logger.debug('LoginPage: Clicking logout link');
    await this.click(this.logoutLink);
  }

  public async clickRegister(): Promise<void> {
    logger.debug('LoginPage: Clicking register button');
    await this.click(this.registerButton);
  }

  public async clickForgotPassword(): Promise<void> {
    logger.debug('LoginPage: Clicking forgot password link');
    await this.click(this.forgotPasswordLink);
  }

  public async clickContinue(): Promise<void> {
    logger.debug('LoginPage: Clicking continue button');
    await this.click(this.continueButton);
  }

  public async isLoginButtonVisible(): Promise<boolean> {
    logger.debug('LoginPage: Checking login button visibility');
    return await this.loginButton.isVisible();
  }

  public async isLogoutVisible(): Promise<boolean> {
    logger.debug('LoginPage: Checking logout link visibility');
    return await this.logoutLink.isVisible();
  }

  /**
   * Retrieves text contents of the main validation message.
   */
  public async getValidationMessage(): Promise<string> {
    logger.debug('LoginPage: Retrieving main error validation message');
    return await this.getText(this.validationSummary);
  }

  /**
   * Retrieves text contents of the field-level email error.
   */
  public async getEmailError(): Promise<string> {
    logger.debug('LoginPage: Retrieving email validation error');
    return await this.getText(this.emailValidationError);
  }

  /**
   * Retrieves text contents of the field-level password error.
   */
  public async getPasswordError(): Promise<string> {
    logger.debug('LoginPage: Retrieving password validation error');
    return await this.getText(this.passwordValidationError);
  }

  /**
   * Checks if user session is active (logout link visible).
   */
  public async isLoggedIn(): Promise<boolean> {
    logger.debug('LoginPage: Verifying if user is logged in');
    return await this.isLogoutVisible();
  }

  /**
   * Checks if user session is inactive (login link/button visible).
   */
  public async isLoggedOut(): Promise<boolean> {
    logger.debug('LoginPage: Verifying if user is logged out');
    return await this.isLoginButtonVisible();
  }

  /**
   * Retrieves the customer name/email text from header account link.
   */
  public async getLoggedInCustomer(): Promise<string> {
    logger.debug('LoginPage: Retrieving logged in customer identifier');
    return await this.getText(this.loggedInCustomerLink);
  }
}
export default LoginPage;
