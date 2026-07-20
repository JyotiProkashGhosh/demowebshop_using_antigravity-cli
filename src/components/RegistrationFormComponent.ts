import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { RegistrationUser } from '../models/RegistrationUser';
import { logger } from '../logger/logger';

/**
 * RegistrationFormComponent encapsulates actions and locators specifically for the
 * User Registration Form found on the `/register` page.
 */
export class RegistrationFormComponent extends BaseComponent {
  // Input fields
  public readonly genderMaleRadio: Locator;
  public readonly genderFemaleRadio: Locator;
  public readonly firstNameInput: Locator;
  public readonly lastNameInput: Locator;
  public readonly emailInput: Locator;
  public readonly passwordInput: Locator;
  public readonly confirmPasswordInput: Locator;

  // Submit button
  public readonly registerButton: Locator;

  // Field validation error elements
  public readonly firstNameValidationError: Locator;
  public readonly lastNameValidationError: Locator;
  public readonly emailValidationError: Locator;
  public readonly passwordValidationError: Locator;
  public readonly confirmPasswordValidationError: Locator;

  // Main error summary
  public readonly validationSummary: Locator;

  constructor(page: Page) {
    // Scopes to the registration form container or the main body of the page if no specific form wrapper
    super(page, page.locator('.registration-form, .page-body'));

    // Form inputs
    this.genderMaleRadio = this.root.locator('#gender-male');
    this.genderFemaleRadio = this.root.locator('#gender-female');
    this.firstNameInput = this.root.locator('#FirstName');
    this.lastNameInput = this.root.locator('#LastName');
    this.emailInput = this.root.locator('#Email');
    this.passwordInput = this.root.locator('#Password');
    this.confirmPasswordInput = this.root.locator('#ConfirmPassword');

    // Buttons
    this.registerButton = this.root.locator('#register-button');

    // Validation messages
    this.firstNameValidationError = this.root.locator('[data-valmsg-for="FirstName"]');
    this.lastNameValidationError = this.root.locator('[data-valmsg-for="LastName"]');
    this.emailValidationError = this.root.locator('[data-valmsg-for="Email"]');
    this.passwordValidationError = this.root.locator('[data-valmsg-for="Password"]');
    this.confirmPasswordValidationError = this.root.locator('[data-valmsg-for="ConfirmPassword"]');
    this.validationSummary = this.root.locator('.validation-summary-errors');
  }

  /**
   * Selects gender radio button.
   */
  public async selectGender(gender?: 'Male' | 'Female' | 'M' | 'F'): Promise<void> {
    if (!gender) return;
    logger.info(`RegistrationFormComponent: Selecting gender: ${gender}`);
    if (gender === 'Male' || gender === 'M') {
      await this.genderMaleRadio.click();
    } else if (gender === 'Female' || gender === 'F') {
      await this.genderFemaleRadio.click();
    }
  }

  /**
   * Enters the first name.
   */
  public async enterFirstName(firstName: string): Promise<void> {
    logger.debug(`RegistrationFormComponent: Entering FirstName`);
    await this.firstNameInput.fill(firstName);
  }

  /**
   * Enters the last name.
   */
  public async enterLastName(lastName: string): Promise<void> {
    logger.debug(`RegistrationFormComponent: Entering LastName`);
    await this.lastNameInput.fill(lastName);
  }

  /**
   * Enters the email.
   */
  public async enterEmail(email: string): Promise<void> {
    logger.debug(`RegistrationFormComponent: Entering Email: ${email}`);
    await this.emailInput.fill(email);
  }

  /**
   * Enters the password.
   */
  public async enterPassword(password: string): Promise<void> {
    logger.debug(`RegistrationFormComponent: Entering Password`);
    await this.passwordInput.fill(password);
  }

  /**
   * Enters the confirm password.
   */
  public async enterConfirmPassword(confirmPassword: string): Promise<void> {
    logger.debug(`RegistrationFormComponent: Entering ConfirmPassword`);
    await this.confirmPasswordInput.fill(confirmPassword);
  }

  /**
   * Clicks the Register button.
   */
  public async clickRegister(): Promise<void> {
    logger.info('RegistrationFormComponent: Clicking Register button');
    await this.registerButton.click();
  }

  /**
   * Fills out the entire registration form using the provided user model.
   */
  public async fillForm(user: RegistrationUser): Promise<void> {
    logger.info(`RegistrationFormComponent: Filling form for user email: ${user.email || 'blank'}`);
    await this.selectGender(user.gender);

    if (user.firstName !== undefined) {
      await this.enterFirstName(user.firstName);
    }
    if (user.lastName !== undefined) {
      await this.enterLastName(user.lastName);
    }
    if (user.email !== undefined) {
      await this.enterEmail(user.email);
    }
    if (user.password !== undefined) {
      await this.enterPassword(user.password);
    }
    if (user.confirmPassword !== undefined) {
      await this.enterConfirmPassword(user.confirmPassword);
    }
  }

  /**
   * Clears the registration form inputs.
   */
  public async clearForm(): Promise<void> {
    logger.info('RegistrationFormComponent: Clearing registration form fields');
    await this.firstNameInput.clear();
    await this.lastNameInput.clear();
    await this.emailInput.clear();
    await this.passwordInput.clear();
    await this.confirmPasswordInput.clear();
  }
}
export default RegistrationFormComponent;
