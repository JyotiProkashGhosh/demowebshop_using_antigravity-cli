import { Page, BrowserContext } from 'playwright';
import { logger } from '../logger/logger';

/**
 * BrowserHelper implements page-level and context-level controls,
 * such as switching tabs, dealing with cookies, and page dialogues.
 */
export class BrowserHelper {
  /**
   * Switches browser focus to a tab or window matching a specific title or URL.
   * @param context Active Playwright BrowserContext
   * @param matchCriterion Title or URL pattern to search for
   */
  public static async switchTab(context: BrowserContext, matchCriterion: string | RegExp): Promise<Page> {
    logger.info(`BrowserHelper: Switching tab matching: ${matchCriterion}`);
    const pages = context.pages();

    for (const targetPage of pages) {
      const title = await targetPage.title();
      const url = targetPage.url();

      const matches =
        typeof matchCriterion === 'string'
          ? title.includes(matchCriterion) || url.includes(matchCriterion)
          : matchCriterion.test(title) || matchCriterion.test(url);

      if (matches) {
        await targetPage.bringToFront();
        logger.debug(`BrowserHelper: Successfully focused tab: ${url}`);
        return targetPage;
      }
    }
    throw new Error(`BrowserHelper: Tab matching "${matchCriterion}" was not found.`);
  }

  /**
   * Clears cookies, localStorage, and sessionStorage for the active page and context.
   */
  public static async clearSessionData(page: Page, context: BrowserContext): Promise<void> {
    logger.info('BrowserHelper: Clearing browser cookies, localStorage and sessionStorage.');
    try {
      await context.clearCookies();
      await page.evaluate(() => {
        window.localStorage.clear();
        window.sessionStorage.clear();
      });
    } catch (error) {
      logger.warn(`BrowserHelper: Failed to clear session data: ${(error as Error).message}`);
    }
  }

  /**
   * Automatically accepts the next alert/confirm/prompt browser dialogue.
   */
  public static async handleNextDialogue(
    page: Page,
    action: 'accept' | 'dismiss' = 'accept',
    promptText?: string
  ): Promise<void> {
    page.once('dialog', async (dialog) => {
      logger.info(`BrowserHelper: Dialog opened [${dialog.type()}] - "${dialog.message()}"`);
      if (action === 'accept') {
        await dialog.accept(promptText);
      } else {
        await dialog.dismiss();
      }
    });
  }
}
