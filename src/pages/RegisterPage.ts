import { Page, Locator, Response } from 'playwright';
import { BasePage } from './base-page';
import { RegistrationFormComponent } from '../components/RegistrationFormComponent';
import { RegistrationUser } from '../models/RegistrationUser';
import { logger } from '../logger/logger';

/**
 * RegisterPage encapsulates locators and interactions for the `/register` route
 * of the Demo Web Shop. In accordance with enterprise POM rules:
 * - It contains zero assertions.
 * - It does not handle validation logic directly.
 * - It delegates form interactions to RegistrationFormComponent.
 */
export class RegisterPage extends BasePage {
  public readonly formComponent: RegistrationFormComponent;

  // Results and confirmation elements
  public readonly successResultText: Locator;
  public readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.formComponent = new RegistrationFormComponent(page);
    this.successResultText = this.page.getByText('Your registration completed', { exact: false }).or(this.page.locator('.result'));
    this.continueButton = this.page.getByRole('button', { name: 'Continue' }).or(this.page.locator('.register-continue-button'));
  }

  /**
   * Opens the registration page directly.
   */
  public override async open(url = '/register'): Promise<Response | null> {
    logger.info('RegisterPage: Opening Register page');
    return await super.open(url);
  }

  /**
   * Orchestrates the complete registration action using a RegistrationUser object.
   */
  public async register(user: RegistrationUser): Promise<void> {
    logger.info(`RegisterPage: Executing registration workflow for: ${user.email || 'blank'}`);
    await this.formComponent.fillForm(user);
    await this.clickRegister();
  }

  /**
   * Selects the gender.
   */
  public async selectGender(gender?: 'Male' | 'Female' | 'M' | 'F'): Promise<void> {
    await this.formComponent.selectGender(gender);
  }

  /**
   * Enters the first name.
   */
  public async enterFirstName(firstName: string): Promise<void> {
    await this.formComponent.enterFirstName(firstName);
  }

  /**
   * Enters the last name.
   */
  public async enterLastName(lastName: string): Promise<void> {
    await this.formComponent.enterLastName(lastName);
  }

  /**
   * Enters the email.
   */
  public async enterEmail(email: string): Promise<void> {
    await this.formComponent.enterEmail(email);
  }

  /**
   * Enters the password.
   */
  public async enterPassword(password: string): Promise<void> {
    await this.formComponent.enterPassword(password);
  }

  /**
   * Enters the confirm password.
   */
  public async enterConfirmPassword(confirmPassword: string): Promise<void> {
    await this.formComponent.enterConfirmPassword(confirmPassword);
  }

  /**
   * Clicks the Register submit button.
   */
  public async clickRegister(): Promise<void> {
    await this.formComponent.clickRegister();
  }

  /**
   * Clicks the Continue button on the registration success page.
   */
  public async clickContinue(): Promise<void> {
    logger.info('RegisterPage: Clicking Continue button');
    await this.continueButton.click();
  }

  /**
   * Retrieves the successful registration text.
   */
  public async getSuccessMessage(): Promise<string> {
    logger.debug('RegisterPage: Retrieving registration success message');
    return await this.successResultText.innerText();
  }

  /**
   * Retrieves the main validation summary error text.
   */
  public async getValidationMessage(): Promise<string> {
    logger.debug('RegisterPage: Retrieving validation summary error message');
    return await this.formComponent.validationSummary.innerText();
  }

  /**
   * Retrieves the first name field validation message.
   */
  public async getFirstNameValidation(): Promise<string> {
    logger.debug('RegisterPage: Retrieving FirstName validation error');
    return await this.formComponent.firstNameValidationError.innerText();
  }

  /**
   * Retrieves the last name field validation message.
   */
  public async getLastNameValidation(): Promise<string> {
    logger.debug('RegisterPage: Retrieving LastName validation error');
    return await this.formComponent.lastNameValidationError.innerText();
  }

  /**
   * Retrieves the email field validation message.
   */
  public async getEmailValidation(): Promise<string> {
    logger.debug('RegisterPage: Retrieving Email validation error');
    return await this.formComponent.emailValidationError.innerText();
  }

  /**
   * Retrieves the password field validation message.
   */
  public async getPasswordValidation(): Promise<string> {
    logger.debug('RegisterPage: Retrieving Password validation error');
    return await this.formComponent.passwordValidationError.innerText();
  }

  /**
   * Retrieves the confirm password field validation message.
   */
  public async getConfirmPasswordValidation(): Promise<string> {
    logger.debug('RegisterPage: Retrieving ConfirmPassword validation error');
    return await this.formComponent.confirmPasswordValidationError.innerText();
  }

  /**
   * Verifies if the registration success result element is visible.
   */
  public async isRegistrationSuccessful(): Promise<boolean> {
    logger.debug('RegisterPage: Checking if registration is successful');
    return await this.successResultText.isVisible();
  }

  /**
   * Verifies if the Register button is visible.
   */
  public async isRegisterButtonVisible(): Promise<boolean> {
    logger.debug('RegisterPage: Checking Register button visibility');
    return await this.formComponent.registerButton.isVisible();
  }

  /**
   * Clears the registration form fields.
   */
  public async clearRegistrationForm(): Promise<void> {
    await this.formComponent.clearForm();
  }
}
export default RegisterPage;
