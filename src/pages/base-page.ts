import { Page, Response, Download } from '@playwright/test';
import { logger } from '../logger/logger';
import { config } from '../config/environment';

/**
 * BasePage is the foundation class for all Page Objects.
 * It encapsulates the Playwright Page instance and provides clean, resilient
 * navigation, lifecycle, and screenshot capabilities.
 */
export abstract class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigates to a given path or absolute URL.
   */
  public async open(url: string): Promise<Response | null> {
    const fullUrl = url.startsWith('http')
      ? url
      : `${config.baseUrl.replace(/\/$/, '')}/${url.replace(/^\//, '')}`;
    logger.info(`Navigating to URL: ${fullUrl}`);
    return await this.page.goto(fullUrl, {
      waitUntil: 'domcontentloaded',
      timeout: config.timeouts.navigation,
    });
  }

  /**
   * Waits for the network to idle.
   */
  public async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout: config.timeouts.navigation });
  }

  /**
   * Gets the current page title.
   */
  public async getTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Gets the current URL string.
   */
  public async getURL(): Promise<string> {
    return this.page.url();
  }

  /**
   * Captures a full-page screenshot.
   */
  public async takeScreenshot(name: string): Promise<Buffer> {
    logger.info(`Taking screenshot: ${name}`);
    return await this.page.screenshot({
      path: `reports/screenshots/${name}.png`,
      fullPage: true,
    });
  }

  /**
   * Triggers a download event on element action.
   */
  public async download(action: () => Promise<void>): Promise<Download> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download', { timeout: config.timeouts.navigation }),
      action(),
    ]);
    return download;
  }
}
export default BasePage;

