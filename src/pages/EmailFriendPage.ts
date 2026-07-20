import { Page, Locator, Response } from 'playwright';
import { BasePage } from './base-page';
import { logger } from '../logger/logger';

/**
 * EmailFriendPage encapsulates email friend form actions on product details pages.
 */
export class EmailFriendPage extends BasePage {
  public readonly friendEmailInput: Locator;
  public readonly yourEmailInput: Locator;
  public readonly personalMessageInput: Locator;
  public readonly submitButton: Locator;
  public readonly successMessage: Locator;
  public readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.friendEmailInput = this.page.getByLabel("Friend's email:", { exact: false }).or(this.page.locator('#FriendEmail'));
    this.yourEmailInput = this.page.getByLabel('Your email address:', { exact: false }).or(this.page.locator('#YourEmailAddress'));
    this.personalMessageInput = this.page.getByLabel('Personal message:', { exact: false }).or(this.page.locator('#PersonalMessage'));
    this.submitButton = this.page.getByRole('button', { name: /send email/i }).or(this.page.locator('input[name="send-email"]'));
    this.successMessage = this.page.getByText('Your message has been sent', { exact: false }).or(this.page.locator('.result, .page-body .result'));
    this.errorMessage = this.page.getByRole('alert').or(this.page.locator('.message-error, .validation-summary-errors, .field-validation-error'));
  }

  /**
   * Directly opens the email friend page for a product ID.
   */
  public async openEmailFriend(productId: string): Promise<Response | null> {
    logger.info(`EmailFriendPage: Opening email friend page for: ${productId}`);
    return await this.open(`/productemailafriend/${productId}`);
  }

  /**
   * Fills and submits the email friend form.
   */
  public async submitEmailFriend(friendEmail: string, yourEmail: string, message = ''): Promise<void> {
    logger.info(`EmailFriendPage: Filling email form to ${friendEmail}`);
    await this.friendEmailInput.fill(friendEmail);
    // Only fill your email if input is enabled/visible (for guest vs logged users)
    const isYourEmailVisible = await this.yourEmailInput.isVisible();
    const isYourEmailEditable = await this.yourEmailInput.isEditable();
    if (isYourEmailVisible && isYourEmailEditable) {
      await this.yourEmailInput.fill(yourEmail);
    }

    await this.personalMessageInput.fill(message);
    await this.submitButton.click();
  }

  public async getSuccessMessage(): Promise<string> {
    try {
      await this.successMessage.first().waitFor({ state: 'visible', timeout: 5000 });
      return (await this.successMessage.first().innerText()).trim();
    } catch {
      return '';
    }
  }

  /**
   * Retrieves validation error message text.
   */
  public async getErrorMessage(): Promise<string> {
    try {
      const errLocator = this.page
        .locator('.validation-summary-errors li, .field-validation-error, .message-error')
        .filter({ hasText: /[a-zA-Z]+/ });
      await errLocator.first().waitFor({ state: 'visible', timeout: 5000 });
      const count = await errLocator.count();
      let combinedText = '';
      for (let i = 0; i < count; i++) {
        combinedText += ' ' + (await errLocator.nth(i).innerText());
      }
      return combinedText.trim();
    } catch {
      return '';
    }
  }
}
export default EmailFriendPage;
