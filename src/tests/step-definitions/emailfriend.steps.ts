import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../fixtures/custom-world';
import { EmailFriendPage } from '../../pages/EmailFriendPage';
import { ProductFlow } from '../../flows/ProductFlow';

// Import JSON test data
import * as emails from '../../data/email-friend.json';
import * as products from '../../data/products.json';

const emailsRecord = emails as Record<
  string,
  { friendEmail: string; yourEmail: string; message: string; expectedMessage?: string }
>;
const productsRecord = products as Record<string, { id: string }>;

Given(
  'the user navigates directly to the email friend page for product {string}',
  async function (this: CustomWorld, productKey: string) {
    const emailPage = this.pageFactory!.getPage(EmailFriendPage);
    const productId = productsRecord[productKey]?.id ?? productKey;
    await emailPage.openEmailFriend(productId);
  }
);

When('the user emails a friend with details key {string}', async function (this: CustomWorld, emailKey: string) {
  // Trigger from product details page
  const flow = new ProductFlow(this.page!, this.pageFactory!);
  const detail = emailsRecord[emailKey];
  if (detail) {
    await flow.emailFriend(detail.friendEmail, detail.yourEmail, detail.message);
  }
});

When(
  'the user submits email friend form with recipient {string} and sender {string} and message {string}',
  async function (this: CustomWorld, recipient: string, sender: string, message: string) {
    const emailPage = this.pageFactory!.getPage(EmailFriendPage);
    await emailPage.submitEmailFriend(recipient, sender, message);
  }
);

Then('the email friend message should be sent successfully', async function (this: CustomWorld) {
  const emailPage = this.pageFactory!.getPage(EmailFriendPage);
  const msg = await emailPage.getSuccessMessage();
  expect(msg.toLowerCase()).toContain('your message has been sent');
});

Then(
  'an email validation error containing {string} should appear on the email friend page',
  async function (this: CustomWorld, expectedMsgKey: string) {
    const emailPage = this.pageFactory!.getPage(EmailFriendPage);
    const expectedMsg = emailsRecord[expectedMsgKey]?.expectedMessage ?? expectedMsgKey;
    const msg = await emailPage.getErrorMessage();
    expect(msg.toLowerCase()).toContain(expectedMsg.toLowerCase());
  }
);
