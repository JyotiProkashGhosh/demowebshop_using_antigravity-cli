import { BeforeAll, AfterAll, Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, firefox, webkit, Browser } from 'playwright';
import { config } from '../config/environment';
import { logger } from '../logger/logger';
import { PageFactory } from '../pages/page-factory';
import { CustomWorld } from '../fixtures/custom-world';
import * as path from 'path';
import * as fs from 'fs';

// Set Gherkin scenario timeout limit from configuration
setDefaultTimeout(config.timeouts.global);

let globalBrowser: Browser;

// Global BeforeAll hook to spin up the target browser instance
BeforeAll(async function () {
  logger.info('Hooks: Initializing Playwright global browser instance');
  const browserType = config.browser;
  const launchOptions = {
    headless: config.headless,
    slowMo: config.slowMo,
  };

  switch (browserType) {
    case 'firefox':
      globalBrowser = await firefox.launch(launchOptions);
      break;
    case 'webkit':
      globalBrowser = await webkit.launch(launchOptions);
      break;
    case 'chromium':
    default:
      globalBrowser = await chromium.launch(launchOptions);
      break;
  }
});

// Scenario-scoped Before hook to configure contexts, pages, and factories
Before(async function (this: CustomWorld, scenario) {
  this.browser = globalBrowser;
  logger.info(`Hooks: Starting Scenario - "${scenario.pickle.name}"`);

  // Check if scenario requires pre-authenticated storageState
  const storageStatePath = path.join(process.cwd(), 'playwright', '.auth', 'user.json');
  const isAuthTagged = scenario.pickle.tags.some(
    (tag) => tag.name.toLowerCase() === '@authenticated' || tag.name.toLowerCase() === '@reusesession'
  );
  const storageStateToUse = isAuthTagged && fs.existsSync(storageStatePath) ? storageStatePath : undefined;

  if (storageStateToUse) {
    logger.info(`Hooks: Loading pre-authenticated storage state from ${storageStatePath}`);
  }

  // Create isolated browser context with custom viewport, storage state, and video directory
  const videoDir = path.join(process.cwd(), 'reports', 'videos');
  this.context = await this.browser.newContext({
    baseURL: config.baseUrl,
    viewport: config.viewport,
    storageState: storageStateToUse,
    recordVideo: config.video !== 'off' ? { dir: videoDir } : undefined,
  });

  // Initialize tracing if configured
  if (config.trace !== 'off') {
    logger.debug('Hooks: Starting Playwright Tracing');
    await this.context.tracing.start({ screenshots: true, snapshots: true, sources: true });
  }

  // Create page and associate the page factory
  this.page = await this.context.newPage();
  this.pageFactory = new PageFactory(this.page);
});

// Scenario-scoped After hook to handle failures (screenshots, traces) and cleanup
After(async function (this: CustomWorld, scenario) {
  logger.info(`Hooks: Ending Scenario - "${scenario.pickle.name}" [Status: ${scenario.result?.status}]`);

  const scenarioFailed = scenario.result?.status === Status.FAILED;
  const scenarioName = scenario.pickle.name.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();

  if (this.page && this.context) {
    // 1. Capture Screenshot on Failure
    const shouldCaptureScreenshot =
      config.screenshot === 'on' || (scenarioFailed && config.screenshot === 'only-on-failure');

    if (shouldCaptureScreenshot) {
      try {
        const screenshotDir = path.join(process.cwd(), 'reports', 'screenshots');
        if (!fs.existsSync(screenshotDir)) {
          fs.mkdirSync(screenshotDir, { recursive: true });
        }
        const screenshotPath = path.join(screenshotDir, `${scenarioName}_failed.png`);
        const screenshotBuffer = await this.page.screenshot({ path: screenshotPath, fullPage: true });

        // Attach screenshot to BDD Cucumber report
        await this.attach(screenshotBuffer, 'image/png');
        logger.info(`Hooks: Captured and attached screenshot on failure: ${screenshotPath}`);
      } catch (error) {
        logger.error(`Hooks: Failed to capture screenshot: ${(error as Error).message}`);
      }
    }

    // 2. Export and Stop Tracing
    const shouldSaveTrace = config.trace === 'on' || (scenarioFailed && config.trace === 'retain-on-failure');

    if (config.trace !== 'off') {
      const traceDir = path.join(process.cwd(), 'reports', 'traces');
      if (!fs.existsSync(traceDir)) {
        fs.mkdirSync(traceDir, { recursive: true });
      }
      const tracePath = path.join(traceDir, `${scenarioName}_trace.zip`);

      try {
        await this.context.tracing.stop({
          path: shouldSaveTrace ? tracePath : undefined,
        });
        if (shouldSaveTrace) {
          logger.info(`Hooks: Saved Playwright trace artifact at: ${tracePath}`);
        }
      } catch (error) {
        logger.error(`Hooks: Failed to stop/export trace: ${(error as Error).message}`);
      }
    } else {
      try {
        await this.context.tracing.stop();
      } catch (error) {
        // Tracing might not have been active
      }
    }

    // Close the page and browser context
    await this.page.close();
    await this.context.close();

    // 3. Process Video recording
    if (config.video !== 'off') {
      const shouldSaveVideo = config.video === 'on' || (scenarioFailed && config.video === 'retain-on-failure');

      try {
        const video = this.page.video();
        if (video) {
          const videoTempPath = await video.path();
          if (videoTempPath && fs.existsSync(videoTempPath)) {
            if (shouldSaveVideo) {
              const videoDestDir = path.join(process.cwd(), 'reports', 'videos');
              if (!fs.existsSync(videoDestDir)) {
                fs.mkdirSync(videoDestDir, { recursive: true });
              }
              const videoDestPath = path.join(videoDestDir, `${scenarioName}.webm`);
              fs.renameSync(videoTempPath, videoDestPath);
              logger.info(`Hooks: Video recording saved to: ${videoDestPath}`);
            } else {
              // Delete the temporary video generated by Playwright context
              fs.unlinkSync(videoTempPath);
            }
          }
        }
      } catch (error) {
        logger.warn(`Hooks: Failed to manage video file: ${(error as Error).message}`);
      }
    }
  }
});

// Global AfterAll hook to close the browser process
AfterAll(async function () {
  logger.info('Hooks: Closing Playwright global browser instance');
  if (globalBrowser) {
    await globalBrowser.close();
  }
});
