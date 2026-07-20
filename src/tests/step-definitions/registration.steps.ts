import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../fixtures/custom-world';
import { RegisterPage } from '../../pages/RegisterPage';
import { RegistrationFlow } from '../../flows/RegistrationFlow';
import { AssertionHelper } from '../../utils/assertion.helper';
import { TestDataFactory } from '../../data/test-data-factory';
import { RegistrationUser } from '../../models/RegistrationUser';

// Import JSON test data profiles
import * as registrationUsers from '../../data/registration-users.json';
import * as invalidRegistrationUsers from '../../data/invalid-registration-users.json';
import * as duplicateUsers from '../../data/duplicate-users.json';
import * as boundaryUsers from '../../data/boundary-users.json';

// Type mappings for typed JSON data mapping
const regUsersRecord = registrationUsers as Record<string, RegistrationUser>;
const invalidRegUsersRecord = invalidRegistrationUsers as Record<string, RegistrationUser>;
const dupUsersRecord = duplicateUsers as Record<string, RegistrationUser>;
const boundaryUsersRecord = boundaryUsers as Record<string, RegistrationUser>;

/**
 * Resolves a key name to a RegistrationUser object from the JSON test data datasets.
 */
function resolveUser(key: string): RegistrationUser {
  return (
    regUsersRecord[key] ||
    invalidRegUsersRecord[key] ||
    dupUsersRecord[key] ||
    boundaryUsersRecord[key] ||
    JSON.parse(key) // support raw JSON string if passed directly
  );
}

Given('the user is on the Registration page', async function (this: CustomWorld) {
  const registerPage = this.pageFactory!.getPage(RegisterPage);
  await registerPage.open();
});

When(
  'the user fills the registration form with user key {string}',
  async function (this: CustomWorld, userKey: string) {
    const registerPage = this.pageFactory!.getPage(RegisterPage);
    const user = resolveUser(userKey);
    let email = user.email;
    const keysToRandomize = [
      'validmaleuser',
      'validfemaleuser',
      'allfieldsuser',
      'unicodeuser',
      'specialcharuser',
      'mixedcaseemailuser',
      'verylongfirstname',
      'sqlinjectionuser',
    ];
    const shouldRandomize = keysToRandomize.includes(userKey.toLowerCase()) || userKey.toLowerCase().includes('random');

    if (email && shouldRandomize) {
      const uniqueEmail = `test_${Date.now()}_${Math.floor(Math.random() * 1000)}@example.com`;
      email = uniqueEmail;
      // Save to context so that we can assert or log in with it later
      this.scenarioContext.set('currentUserEmail', uniqueEmail);
    } else if (email) {
      this.scenarioContext.set('currentUserEmail', email);
    }

    await registerPage.formComponent.fillForm({
      ...user,
      email,
    });
  }
);

When('the user submits the registration form', async function (this: CustomWorld) {
  const registerPage = this.pageFactory!.getPage(RegisterPage);
  await registerPage.clickRegister();
});

When('the user registers with valid user key {string}', async function (this: CustomWorld, userKey: string) {
  const flow = new RegistrationFlow(this.page!, this.pageFactory!);
  const user = { ...resolveUser(userKey) };

  const uniqueEmail = `test_${Date.now()}_${Math.floor(Math.random() * 1000)}@example.com`;
  user.email = uniqueEmail;
  this.scenarioContext.set('currentUserEmail', uniqueEmail);

  await flow.registerNewUser(user);
});

When('the user registers with a random user', async function (this: CustomWorld) {
  const flow = new RegistrationFlow(this.page!, this.pageFactory!);
  const randomData = TestDataFactory.generateUserData();

  const user: RegistrationUser = {
    gender: Math.random() > 0.5 ? 'Male' : 'Female',
    firstName: randomData.firstName,
    lastName: randomData.lastName,
    email: randomData.email,
    password: randomData.password,
    confirmPassword: randomData.password,
  };

  this.scenarioContext.set('currentUserEmail', user.email);
  this.scenarioContext.set('currentUserPassword', user.password);
  this.scenarioContext.set('currentUserFirstName', user.firstName);

  await flow.registerNewUser(user);
});

When('the user registers and logs out with a random user', async function (this: CustomWorld) {
  const flow = new RegistrationFlow(this.page!, this.pageFactory!);
  const randomData = TestDataFactory.generateUserData();

  const user: RegistrationUser = {
    gender: 'Female',
    firstName: randomData.firstName,
    lastName: randomData.lastName,
    email: randomData.email,
    password: randomData.password,
    confirmPassword: randomData.password,
  };

  this.scenarioContext.set('currentUserEmail', user.email);
  await flow.registerAndLogout(user);
});

When(
  'the user registers with user key {string} and then continues',
  async function (this: CustomWorld, userKey: string) {
    const registerPage = this.pageFactory!.getPage(RegisterPage);
    const flow = new RegistrationFlow(this.page!, this.pageFactory!);
    const user = { ...resolveUser(userKey) };

    const uniqueEmail = `test_${Date.now()}_${Math.floor(Math.random() * 1000)}@example.com`;
    user.email = uniqueEmail;
    this.scenarioContext.set('currentUserEmail', uniqueEmail);

    await flow.registerNewUser(user);
    await registerPage.clickContinue();
  }
);

Then('the account should be created successfully', async function (this: CustomWorld) {
  const flow = new RegistrationFlow(this.page!, this.pageFactory!);
  const email = this.scenarioContext.get('currentUserEmail') as string;
  await flow.verifySuccessfulRegistration(email);
});

Then('the user should be logged in as the registered user', async function (this: CustomWorld) {
  const flow = new RegistrationFlow(this.page!, this.pageFactory!);
  const email = this.scenarioContext.get('currentUserEmail') as string;
  await flow.verifySuccessfulRegistration(email);
});

Then('a registration success message {string} should appear', async function (this: CustomWorld, expectedMsg: string) {
  const registerPage = this.pageFactory!.getPage(RegisterPage);
  await AssertionHelper.verifyVisible(registerPage.successResultText);
  await AssertionHelper.verifyText(registerPage.successResultText, expectedMsg);
});

Then('the user clicks the Continue button', async function (this: CustomWorld) {
  const registerPage = this.pageFactory!.getPage(RegisterPage);
  await registerPage.clickContinue();
});

Then(
  'the registration validation summary {string} should appear',
  async function (this: CustomWorld, expectedMsg: string) {
    const registerPage = this.pageFactory!.getPage(RegisterPage);
    await AssertionHelper.verifyVisible(registerPage.formComponent.validationSummary);
    await AssertionHelper.verifyText(registerPage.formComponent.validationSummary, expectedMsg);
  }
);

async function verifyFieldError(locator: import('playwright').Locator, expectedMsg: string): Promise<void> {
  if (!expectedMsg) {
    await AssertionHelper.verifyHidden(locator);
  } else {
    await AssertionHelper.verifyVisible(locator);
    await AssertionHelper.verifyText(locator, expectedMsg);
  }
}

Then(
  'a first name validation error {string} should appear on the registration page',
  async function (this: CustomWorld, expectedMsg: string) {
    const registerPage = this.pageFactory!.getPage(RegisterPage);
    await verifyFieldError(registerPage.formComponent.firstNameValidationError, expectedMsg);
  }
);

Then(
  'a last name validation error {string} should appear on the registration page',
  async function (this: CustomWorld, expectedMsg: string) {
    const registerPage = this.pageFactory!.getPage(RegisterPage);
    await verifyFieldError(registerPage.formComponent.lastNameValidationError, expectedMsg);
  }
);

Then(
  'an email validation error {string} should appear on the registration page',
  async function (this: CustomWorld, expectedMsg: string) {
    const registerPage = this.pageFactory!.getPage(RegisterPage);
    await verifyFieldError(registerPage.formComponent.emailValidationError, expectedMsg);
  }
);

Then(
  'a password validation error {string} should appear on the registration page',
  async function (this: CustomWorld, expectedMsg: string) {
    const registerPage = this.pageFactory!.getPage(RegisterPage);
    await verifyFieldError(registerPage.formComponent.passwordValidationError, expectedMsg);
  }
);

Then(
  'a confirm password validation error {string} should appear on the registration page',
  async function (this: CustomWorld, expectedMsg: string) {
    const registerPage = this.pageFactory!.getPage(RegisterPage);
    await verifyFieldError(registerPage.formComponent.confirmPasswordValidationError, expectedMsg);
  }
);

Then('the first name input field should have focus', async function (this: CustomWorld) {
  const registerPage = this.pageFactory!.getPage(RegisterPage);
  await expect(registerPage.formComponent.firstNameInput).toBeFocused();
});

Then('the last name input field should have focus', async function (this: CustomWorld) {
  const registerPage = this.pageFactory!.getPage(RegisterPage);
  await expect(registerPage.formComponent.lastNameInput).toBeFocused();
});

Then('the gender male radio option should have focus', async function (this: CustomWorld) {
  const registerPage = this.pageFactory!.getPage(RegisterPage);
  await expect(registerPage.formComponent.genderMaleRadio).toBeFocused();
});

Then('the registration fields should be empty', async function (this: CustomWorld) {
  const registerPage = this.pageFactory!.getPage(RegisterPage);
  await expect(registerPage.formComponent.firstNameInput).toBeEmpty();
  await expect(registerPage.formComponent.lastNameInput).toBeEmpty();
  await expect(registerPage.formComponent.emailInput).toBeEmpty();
  await expect(registerPage.formComponent.passwordInput).toBeEmpty();
  await expect(registerPage.formComponent.confirmPasswordInput).toBeEmpty();
});

When('the user focuses the first name input field', async function (this: CustomWorld) {
  const registerPage = this.pageFactory!.getPage(RegisterPage);
  await registerPage.formComponent.firstNameInput.focus();
});

Then('the registration email input field should have focus', async function (this: CustomWorld) {
  const registerPage = this.pageFactory!.getPage(RegisterPage);
  await expect(registerPage.formComponent.emailInput).toBeFocused();
});

Then('the registration should not succeed', async function (this: CustomWorld) {
  const registerPage = this.pageFactory!.getPage(RegisterPage);
  await AssertionHelper.verifyHidden(registerPage.successResultText);
});
