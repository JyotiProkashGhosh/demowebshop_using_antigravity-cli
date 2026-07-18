import { Page } from 'playwright';
import * as path from 'path';
import * as fs from 'fs';
import { logger } from '../logger/logger';

/**
 * ScreenshotHelper handles full-page screenshot capturing, generating unique filenames
 * based on the scenario name and saving them to the appropriate reports directory.
 */
export class ScreenshotHelper {
  /**
   * Captures a full page screenshot and saves it.
   * @param page Active Playwright Page instance
   * @param scenarioName Name of the running test/scenario for file labeling
   * @returns Buffer containing the screenshot binary data
   */
  public static async capture(page: Page, scenarioName: string): Promise<Buffer> {
    const timestamp = new Date().getTime();
    const sanitizedName = scenarioName.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
    const fileName = `${sanitizedName}_${timestamp}.png`;

    const screenshotDir = path.join(process.cwd(), 'reports', 'screenshots');
    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }

    const filePath = path.join(screenshotDir, fileName);
    logger.info(`ScreenshotHelper: Saving screenshot to ${filePath}`);

    try {
      const buffer = await page.screenshot({
        path: filePath,
        fullPage: true,
      });
      return buffer;
    } catch (error) {
      logger.error(`ScreenshotHelper: Failed to capture screenshot: ${(error as Error).message}`);
      throw error;
    }
  }
}
