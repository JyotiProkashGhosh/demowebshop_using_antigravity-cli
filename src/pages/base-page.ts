import { Page, Locator, Response, Download } from 'playwright';
import { logger } from '../logger/logger';
import { config } from '../config/environment';

/**
 * BasePage is the foundation class for all Page Objects.
 * It encapsulates the Playwright Page instance and provides wrapper methods
 * for browser actions, ensuring consistent logging, error handling, and timeout applications.
 *
 * Crucially, it accepts ONLY Locator objects, never string selectors, to enforce the POM design.
 */
export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigates to a URL.
   * @param url Absolute or relative URL path
   */
  public async open(url: string): Promise<Response | null> {
    let targetUrl = url.startsWith('http') ? url : `${config.baseUrl}${url.startsWith('/') ? url : `/${url}`}`;
    targetUrl = targetUrl.replace(/([^:]\/)\/+/g, '$1');
    logger.info(`Navigating to URL: ${targetUrl}`);
    try {
      return await this.page.goto(targetUrl, {
        waitUntil: 'load',
        timeout: config.timeouts.navigation,
      });
    } catch (error) {
      logger.error(`Navigation to URL ${targetUrl} failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Clicks on an element identified by the Locator.
   */
  public async click(locator: Locator): Promise<void> {
    logger.debug('Performing Click operation');
    try {
      await locator.click({ timeout: config.timeouts.action });
    } catch (error) {
      logger.error(`Click action failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Fills an input field with text.
   */
  public async fill(locator: Locator, text: string): Promise<void> {
    logger.debug(`Performing Fill operation with value: [REDACTED_SENSITIVE]`);
    try {
      await locator.fill(text, { timeout: config.timeouts.action });
    } catch (error) {
      logger.error(`Fill action failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Clears the input field.
   */
  public async clear(locator: Locator): Promise<void> {
    logger.debug('Performing Clear operation');
    try {
      await locator.clear({ timeout: config.timeouts.action });
    } catch (error) {
      logger.error(`Clear action failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Types text into a field character-by-character (useful for triggering autocomplete/event handlers).
   */
  public async type(locator: Locator, text: string, options?: { delay?: number }): Promise<void> {
    logger.debug(`Performing Type operation character-by-character`);
    try {
      await locator.pressSequentially(text, {
        delay: options?.delay ?? 50,
        timeout: config.timeouts.action,
      });
    } catch (error) {
      logger.error(`Type action failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Press a specific keyboard key.
   */
  public async press(locator: Locator, key: string): Promise<void> {
    logger.debug(`Performing Press operation for key: ${key}`);
    try {
      await locator.press(key, { timeout: config.timeouts.action });
    } catch (error) {
      logger.error(`Press key ${key} failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Hovers over an element.
   */
  public async hover(locator: Locator): Promise<void> {
    logger.debug('Performing Hover operation');
    try {
      await locator.hover({ timeout: config.timeouts.action });
    } catch (error) {
      logger.error(`Hover action failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Double clicks on an element.
   */
  public async doubleClick(locator: Locator): Promise<void> {
    logger.debug('Performing Double-Click operation');
    try {
      await locator.dblclick({ timeout: config.timeouts.action });
    } catch (error) {
      logger.error(`Double click action failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Right clicks on an element.
   */
  public async rightClick(locator: Locator): Promise<void> {
    logger.debug('Performing Right-Click operation');
    try {
      await locator.click({
        button: 'right',
        timeout: config.timeouts.action,
      });
    } catch (error) {
      logger.error(`Right click action failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Scrolls the element into the browser viewport.
   */
  public async scrollIntoView(locator: Locator): Promise<void> {
    logger.debug('Performing Scroll Into View operation');
    try {
      await locator.scrollIntoViewIfNeeded({ timeout: config.timeouts.action });
    } catch (error) {
      logger.error(`Scroll into view failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Waits until the locator matches a visible element.
   */
  public async waitForVisible(locator: Locator, timeout?: number): Promise<void> {
    const activeTimeout = timeout ?? config.timeouts.action;
    logger.debug(`Waiting for locator to be visible, timeout: ${activeTimeout}ms`);
    try {
      await locator.waitFor({
        state: 'visible',
        timeout: activeTimeout,
      });
    } catch (error) {
      logger.error(`Wait for visible failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Waits until the locator matches an invisible or detached element.
   */
  public async waitForHidden(locator: Locator, timeout?: number): Promise<void> {
    const activeTimeout = timeout ?? config.timeouts.action;
    logger.debug(`Waiting for locator to be hidden, timeout: ${activeTimeout}ms`);
    try {
      await locator.waitFor({
        state: 'hidden',
        timeout: activeTimeout,
      });
    } catch (error) {
      logger.error(`Wait for hidden failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Waits until the element matches an enabled state.
   */
  public async waitForEnabled(locator: Locator, timeout?: number): Promise<void> {
    const activeTimeout = timeout ?? config.timeouts.action;
    logger.debug(`Waiting for locator to be enabled, timeout: ${activeTimeout}ms`);
    try {
      // We check state periodically or use custom assertions since locator.waitFor does not natively support 'enabled'
      await this.page.waitForFunction(
        async (el) => (el ? !(el as HTMLButtonElement).disabled : false),
        await locator.elementHandle({ timeout: activeTimeout }),
        { timeout: activeTimeout }
      );
    } catch (error) {
      logger.error(`Wait for enabled failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Waits for a specific URL match.
   */
  public async waitForURL(
    url: string | RegExp | ((url: URL) => boolean),
    options?: { timeout?: number }
  ): Promise<void> {
    logger.debug(`Waiting for URL: ${url}`);
    try {
      await this.page.waitForURL(url, {
        timeout: options?.timeout ?? config.timeouts.navigation,
      });
    } catch (error) {
      logger.error(`Wait for URL failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Waits for a specific page load state.
   */
  public async waitForLoadState(state?: 'load' | 'domcontentloaded' | 'networkidle'): Promise<void> {
    const targetState = state ?? 'load';
    logger.debug(`Waiting for load state: ${targetState}`);
    try {
      await this.page.waitForLoadState(targetState, {
        timeout: config.timeouts.navigation,
      });
    } catch (error) {
      logger.error(`Wait for load state ${targetState} failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Takes a screenshot of the current page.
   */
  public async takeScreenshot(filePath: string): Promise<Buffer> {
    logger.info(`Taking screenshot and saving to: ${filePath}`);
    try {
      return await this.page.screenshot({
        path: filePath,
        fullPage: true,
      });
    } catch (error) {
      logger.error(`Screenshot capture failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Gets inner text of an element.
   */
  public async getText(locator: Locator): Promise<string> {
    logger.debug('Getting element text');
    try {
      return await locator.innerText({ timeout: config.timeouts.action });
    } catch (error) {
      logger.error(`Get text failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Gets an attribute value from an element.
   */
  public async getAttribute(locator: Locator, name: string): Promise<string | null> {
    logger.debug(`Getting attribute '${name}' value`);
    try {
      return await locator.getAttribute(name, { timeout: config.timeouts.action });
    } catch (error) {
      logger.error(`Get attribute ${name} failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Verifies if the element is visible on the page.
   */
  public async isVisible(locator: Locator): Promise<boolean> {
    logger.debug('Checking if locator is visible');
    try {
      return await locator.isVisible({ timeout: config.timeouts.action });
    } catch (error) {
      logger.error(`IsVisible check failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Verifies if the element is enabled.
   */
  public async isEnabled(locator: Locator): Promise<boolean> {
    logger.debug('Checking if locator is enabled');
    try {
      return await locator.isEnabled({ timeout: config.timeouts.action });
    } catch (error) {
      logger.error(`IsEnabled check failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Verifies if a checkbox or radio button is checked.
   */
  public async isChecked(locator: Locator): Promise<boolean> {
    logger.debug('Checking if locator is checked');
    try {
      return await locator.isChecked({ timeout: config.timeouts.action });
    } catch (error) {
      logger.error(`IsChecked check failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Selects an option from a dropdown menu.
   */
  public async selectDropdown(
    locator: Locator,
    value: string | string[] | { value?: string; label?: string; index?: number }
  ): Promise<string[]> {
    logger.debug('Selecting option from dropdown');
    try {
      return await locator.selectOption(value, { timeout: config.timeouts.action });
    } catch (error) {
      logger.error(`Select dropdown failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Uploads one or multiple files.
   */
  public async uploadFile(locator: Locator, filePath: string | string[]): Promise<void> {
    logger.info(`Uploading file(s): ${JSON.stringify(filePath)}`);
    try {
      await locator.setInputFiles(filePath, { timeout: config.timeouts.action });
    } catch (error) {
      logger.error(`File upload failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Triggers a download and returns the Download object.
   */
  public async download(locator: Locator): Promise<Download> {
    logger.info('Triggering file download');
    try {
      const [download] = await Promise.all([
        this.page.waitForEvent('download', { timeout: config.timeouts.navigation }),
        locator.click({ timeout: config.timeouts.action }),
      ]);
      return download;
    } catch (error) {
      logger.error(`File download triggered by click failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Drags a source element and drops it onto a target element.
   */
  public async dragAndDrop(source: Locator, target: Locator): Promise<void> {
    logger.info('Performing Drag and Drop operation');
    try {
      await source.dragTo(target, { timeout: config.timeouts.action });
    } catch (error) {
      logger.error(`Drag and drop failed: ${(error as Error).message}`);
      throw error;
    }
  }
}
