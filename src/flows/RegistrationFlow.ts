import { Page } from 'playwright';
import { PageFactory } from '../pages/page-factory';
import { RegisterPage } from '../pages/RegisterPage';
import { HeaderComponent } from '../components/HeaderComponent';
import { AssertionHelper } from '../utils/assertion.helper';
import { RegistrationUser } from '../models/RegistrationUser';
import { ValidationMessage } from '../models/ValidationMessage';
import { logger } from '../logger/logger';

/**
 * RegistrationFlow is a Business Flow Orchestrator.
 * It manages cross-page user registration flows by orchestrating multiple Page Objects
 * and Components, keeping step definitions clean and focus-oriented.
 */
export class RegistrationFlow {
  private readonly pageFactory: PageFactory;
  private readonly header: HeaderComponent;

  constructor(page: Page, pageFactory: PageFactory) {
    this.pageFactory = pageFactory;
    this.header = new HeaderComponent(page);
  }

  /**
   * Performs the registration flow for a new user.
   */
  public async registerNewUser(user: RegistrationUser): Promise<void> {
    logger.info(`RegistrationFlow: Registering new user: ${user.email}`);
    const registerPage = this.pageFactory.getPage(RegisterPage);
    await registerPage.open();
    await registerPage.register(user);
  }

  /**
   * Performs the registration flow for an existing user (duplicate registration).
   */
  public async registerExistingUser(user: RegistrationUser): Promise<void> {
    logger.info(`RegistrationFlow: Attempting duplicate registration for: ${user.email}`);
    await this.registerNewUser(user);
  }

  /**
   * Performs the registration flow using invalid or incomplete input.
   */
  public async registerWithInvalidData(user: RegistrationUser): Promise<void> {
    logger.info(`RegistrationFlow: Registering with invalid data`);
    await this.registerNewUser(user);
  }

  /**
   * Verifies that the registration was successful.
   * Asserts the success text and that the user is automatically logged in.
   */
  public async verifySuccessfulRegistration(expectedEmail: string): Promise<void> {
    logger.info(`RegistrationFlow: Verifying successful registration for ${expectedEmail}`);
    const registerPage = this.pageFactory.getPage(RegisterPage);

    // Verify successful registration text is visible
    await AssertionHelper.verifyVisible(registerPage.successResultText);
    await AssertionHelper.verifyText(registerPage.successResultText, 'Your registration completed');

    // Automatic Login validation: check header name
    await AssertionHelper.verifyVisible(this.header.logoutLink);
    await AssertionHelper.verifyText(this.header.myAccountLink, expectedEmail);
  }

  /**
   * Verifies that registration failed with expected error messages.
   */
  public async verifyRegistrationFailure(
    expectedSummary?: string,
    fieldErrors?: Partial<ValidationMessage>
  ): Promise<void> {
    logger.info('RegistrationFlow: Verifying registration failure messages');
    const registerPage = this.pageFactory.getPage(RegisterPage);

    if (expectedSummary) {
      await AssertionHelper.verifyVisible(registerPage.formComponent.validationSummary);
      await AssertionHelper.verifyText(registerPage.formComponent.validationSummary, expectedSummary);
    }

    if (fieldErrors) {
      if (fieldErrors.firstName) {
        await AssertionHelper.verifyVisible(registerPage.formComponent.firstNameValidationError);
        await AssertionHelper.verifyText(registerPage.formComponent.firstNameValidationError, fieldErrors.firstName);
      }
      if (fieldErrors.lastName) {
        await AssertionHelper.verifyVisible(registerPage.formComponent.lastNameValidationError);
        await AssertionHelper.verifyText(registerPage.formComponent.lastNameValidationError, fieldErrors.lastName);
      }
      if (fieldErrors.email) {
        await AssertionHelper.verifyVisible(registerPage.formComponent.emailValidationError);
        await AssertionHelper.verifyText(registerPage.formComponent.emailValidationError, fieldErrors.email);
      }
      if (fieldErrors.password) {
        await AssertionHelper.verifyVisible(registerPage.formComponent.passwordValidationError);
        await AssertionHelper.verifyText(registerPage.formComponent.passwordValidationError, fieldErrors.password);
      }
      if (fieldErrors.confirmPassword) {
        await AssertionHelper.verifyVisible(registerPage.formComponent.confirmPasswordValidationError);
        await AssertionHelper.verifyText(
          registerPage.formComponent.confirmPasswordValidationError,
          fieldErrors.confirmPassword
        );
      }
    }
  }

  /**
   * Registers a user and ensures they are logged in.
   */
  public async registerAndLogin(user: RegistrationUser): Promise<void> {
    logger.info(`RegistrationFlow: Registering and logging in user: ${user.email}`);
    await this.registerNewUser(user);
    if (user.email) {
      await this.verifySuccessfulRegistration(user.email);
    }
  }

  /**
   * Registers a new user and then logs out immediately.
   */
  public async registerAndLogout(user: RegistrationUser): Promise<void> {
    logger.info(`RegistrationFlow: Registering and logging out user: ${user.email}`);
    await this.registerNewUser(user);

    // Verify successful registration first
    if (user.email) {
      await this.verifySuccessfulRegistration(user.email);
    }

    // Click logout
    await this.header.clickLogout();

    // Verify logged out state
    await AssertionHelper.verifyVisible(this.header.loginLink);
    await AssertionHelper.verifyHidden(this.header.logoutLink);
  }

  /**
   * Registers a user and then executes a navigation action.
   */
  public async registerAndNavigate(user: RegistrationUser, navigateAction: () => Promise<void>): Promise<void> {
    logger.info(`RegistrationFlow: Registering and executing custom navigation`);
    await this.registerNewUser(user);
    if (user.email) {
      await this.verifySuccessfulRegistration(user.email);
    }
    await navigateAction();
  }
}
export default RegistrationFlow;
