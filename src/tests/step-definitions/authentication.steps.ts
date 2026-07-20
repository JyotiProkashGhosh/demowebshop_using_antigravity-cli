import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../fixtures/custom-world';
import { LoginPage } from '../../pages/LoginPage';
import { HeaderComponent } from '../../components/HeaderComponent';
import { AuthenticationFlow } from '../../flows/AuthenticationFlow';
import { AssertionHelper } from '../../utils/assertion.helper';
import { config } from '../../config/environment';

// Import JSON test data profiles
import * as users from '../../data/users.json';
import * as invalidUsers from '../../data/invalid-users.json';

// Type definitions for typed JSON data mapping
interface UserDataRecord {
  readonly firstName?: string;
  readonly lastName?: string;
  readonly email: string;
  readonly password?: string;
  readonly role?: string;
  readonly status?: string;
}

interface InvalidUserDataRecord {
  readonly email?: string;
  readonly password?: string;
  readonly description?: string;
}

const usersRecord = users as Record<string, UserDataRecord>;
const invalidUsersRecord = invalidUsers as Record<string, InvalidUserDataRecord>;

Given('the user is on the Login page', async function (this: CustomWorld) {
  const loginPage = this.pageFactory!.getPage(LoginPage);
  await loginPage.open();
});

When('the user enters email {string}', async function (this: CustomWorld, emailKey: string) {
  const loginPage = this.pageFactory!.getPage(LoginPage);
  let email = usersRecord[emailKey]?.email ?? invalidUsersRecord[emailKey]?.email ?? emailKey;
  if (emailKey === 'registeredUser' && this.scenarioContext.get('currentUserEmail')) {
    email = this.scenarioContext.get('currentUserEmail') as string;
  }
  await loginPage.enterEmail(email);
});

When('the user enters password {string}', async function (this: CustomWorld, passwordKey: string) {
  const loginPage = this.pageFactory!.getPage(LoginPage);
  const password = usersRecord[passwordKey]?.password ?? invalidUsersRecord[passwordKey]?.password ?? passwordKey;
  await loginPage.enterPassword(password);
});

When('the user clicks the Login button', async function (this: CustomWorld) {
  const loginPage = this.pageFactory!.getPage(LoginPage);
  await loginPage.clickLogin();
});

When(
  'the user logs in with email {string} and password {string}',
  async function (this: CustomWorld, emailKey: string, passwordKey: string) {
    const flow = new AuthenticationFlow(this.page!, this.pageFactory!);
    let email = usersRecord[emailKey]?.email ?? invalidUsersRecord[emailKey]?.email ?? emailKey;
    if (emailKey === 'registeredUser' && this.scenarioContext.get('currentUserEmail')) {
      email = this.scenarioContext.get('currentUserEmail') as string;
    }
    const password = usersRecord[passwordKey]?.password ?? invalidUsersRecord[passwordKey]?.password ?? passwordKey;
    await flow.loginWithCredentials({ email, password });
  }
);

When('the user checks the Remember Me option', async function (this: CustomWorld) {
  const loginPage = this.pageFactory!.getPage(LoginPage);
  const isChecked = await loginPage.rememberMeCheckbox.isChecked();
  if (!isChecked) {
    await loginPage.rememberMeCheckbox.click();
  }
});

When('the user logs out', async function (this: CustomWorld) {
  const flow = new AuthenticationFlow(this.page!, this.pageFactory!);
  await flow.logout();
});

Then('the user should be logged in as {string}', async function (this: CustomWorld, emailKey: string) {
  const flow = new AuthenticationFlow(this.page!, this.pageFactory!);
  let email = usersRecord[emailKey]?.email ?? emailKey;
  if (emailKey === 'registeredUser' && this.scenarioContext.get('currentUserEmail')) {
    email = this.scenarioContext.get('currentUserEmail') as string;
  }
  await flow.verifyLoggedIn(email);
});

Then('the user should be logged out', async function (this: CustomWorld) {
  const flow = new AuthenticationFlow(this.page!, this.pageFactory!);
  await flow.verifyLoggedOut();
});

Then('a validation message {string} should be displayed', async function (this: CustomWorld, expectedMsg: string) {
  const loginPage = this.pageFactory!.getPage(LoginPage);
  await AssertionHelper.verifyText(loginPage.validationSummary, expectedMsg);
});

Then('an email error {string} should be displayed', async function (this: CustomWorld, expectedMsg: string) {
  const loginPage = this.pageFactory!.getPage(LoginPage);
  await AssertionHelper.verifyText(loginPage.emailValidationError, expectedMsg);
});

Then('a password error {string} should be displayed', async function (this: CustomWorld, expectedMsg: string) {
  const loginPage = this.pageFactory!.getPage(LoginPage);
  await AssertionHelper.verifyText(loginPage.passwordValidationError, expectedMsg);
});

When('the user refreshes the browser', async function (this: CustomWorld) {
  await this.page!.reload();
});

When('the user navigates back in browser history', async function (this: CustomWorld) {
  await this.page!.goBack();
});

When('the user navigates forward in browser history', async function (this: CustomWorld) {
  await this.page!.goForward();
});

When(
  'the user attempts to access the protected page {string}',
  async function (this: CustomWorld, relativeUrl: string) {
    await this.page!.goto(config.baseUrl + relativeUrl);
  }
);

Then('the user should be redirected to the Login page', async function (this: CustomWorld) {
  await AssertionHelper.verifyURL(this.page!, /.*\/login.*/);
});

Then('the page URL should contain {string}', async function (this: CustomWorld, urlPart: string) {
  const currentUrl = decodeURIComponent(this.page!.url());
  const decodedPart = decodeURIComponent(urlPart);
  expect(currentUrl).toContain(decodedPart);
});

When('the user presses the Tab key', async function (this: CustomWorld) {
  await this.page!.keyboard.press('Tab');
});

When('the user presses the Enter key', async function (this: CustomWorld) {
  await this.page!.keyboard.press('Enter');
});

Then('the email input field should have focus', async function (this: CustomWorld) {
  const loginPage = this.pageFactory!.getPage(LoginPage);
  await expect(loginPage.emailInput).toBeFocused();
});

When('the user resizes the viewport to {string}', async function (this: CustomWorld, sizeName: string) {
  let width = 1280;
  let height = 720;
  if (sizeName === 'tablet') {
    width = 768;
    height = 1024;
  } else if (sizeName === 'mobile') {
    width = 375;
    height = 667;
  }
  await this.page!.setViewportSize({ width, height });
});

When('the user opens a new browser tab and navigates to the home page', async function (this: CustomWorld) {
  const newPage = await this.context!.newPage();
  await newPage.goto(config.baseUrl);
});

Then('the user should be logged in on the new tab as {string}', async function (this: CustomWorld, emailKey: string) {
  let email = usersRecord[emailKey]?.email ?? emailKey;
  if (emailKey === 'registeredUser' && this.scenarioContext.get('currentUserEmail')) {
    email = this.scenarioContext.get('currentUserEmail') as string;
  }
  const pages = this.context!.pages();
  const newPage = pages[pages.length - 1];

  const header = new HeaderComponent(newPage);
  await expect(header.logoutLink).toBeVisible();
  const text = await header.getCustomerName();
  expect(text).toContain(email);
});

Then('the email input field should be visible', async function (this: CustomWorld) {
  const loginPage = this.pageFactory!.getPage(LoginPage);
  await AssertionHelper.verifyVisible(loginPage.emailInput);
});
