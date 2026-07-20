import { Page, Locator } from '@playwright/test';
import { BaseComponent } from './base-component';
import { RegistrationUser } from '../models/RegistrationUser';
import { logger } from '../logger/logger';

/**
 * RegistrationFormComponent encapsulates actions and locators for the
 * User Registration Form found on the `/register` page.
 */
export class RegistrationFormComponent extends BaseComponent {
  // Accessible Form Inputs
  public readonly genderMaleRadio: Locator;
  public readonly genderFemaleRadio: Locator;
  public readonly firstNameInput: Locator;
  public readonly lastNameInput: Locator;
  public readonly emailInput: Locator;
  public readonly passwordInput: Locator;
  public readonly confirmPasswordInput: Locator;

  // Accessible Buttons
  public readonly registerButton: Locator;

  // Validation Error Elements
  public readonly firstNameValidationError: Locator;
  public readonly lastNameValidationError: Locator;
  public readonly emailValidationError: Locator;
  public readonly passwordValidationError: Locator;
  public readonly confirmPasswordValidationError: Locator;
  public readonly validationSummary: Locator;

  constructor(page: Page) {
    super(page, page.locator('.registration-form, .page-body'));

    // Accessible Locators
    this.genderMaleRadio = this.page.getByLabel('Male', { exact: true });
    this.genderFemaleRadio = this.page.getByLabel('Female', { exact: true });
    this.firstNameInput = this.page.getByLabel('First name:', { exact: false });
    this.lastNameInput = this.page.getByLabel('Last name:', { exact: false });
    this.emailInput = this.page.getByLabel('Email:', { exact: false });
    this.passwordInput = this.page.getByLabel('Password:', { exact: true });
    this.confirmPasswordInput = this.page.getByLabel('Confirm password:', { exact: false });

    // Accessible Buttons
    this.registerButton = this.page.getByRole('button', { name: 'Register' });

    // Validation messages
    this.firstNameValidationError = this.root.locator('[data-valmsg-for="FirstName"]');
    this.lastNameValidationError = this.root.locator('[data-valmsg-for="LastName"]');
    this.emailValidationError = this.root.locator('[data-valmsg-for="Email"]');
    this.passwordValidationError = this.root.locator('[data-valmsg-for="Password"]');
    this.confirmPasswordValidationError = this.root.locator('[data-valmsg-for="ConfirmPassword"]');
    this.validationSummary = this.root.locator('.validation-summary-errors');
  }

  public async selectGender(gender?: 'Male' | 'Female' | 'M' | 'F'): Promise<void> {
    if (!gender) return;
    logger.info(`RegistrationFormComponent: Selecting gender: ${gender}`);
    if (gender === 'Male' || gender === 'M') {
      await this.genderMaleRadio.check();
    } else if (gender === 'Female' || gender === 'F') {
      await this.genderFemaleRadio.check();
    }
  }

  public async enterFirstName(firstName: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
  }

  public async enterLastName(lastName: string): Promise<void> {
    await this.lastNameInput.fill(lastName);
  }

  public async enterEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  public async enterPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  public async enterConfirmPassword(confirmPassword: string): Promise<void> {
    await this.confirmPasswordInput.fill(confirmPassword);
  }

  public async clickRegister(): Promise<void> {
    logger.info('RegistrationFormComponent: Clicking Register button');
    await this.registerButton.click();
  }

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

  public async clearForm(): Promise<void> {
    await this.firstNameInput.clear();
    await this.lastNameInput.clear();
    await this.emailInput.clear();
    await this.passwordInput.clear();
    await this.confirmPasswordInput.clear();
  }
}
export default RegistrationFormComponent;

