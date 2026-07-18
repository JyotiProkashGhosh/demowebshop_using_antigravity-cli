import { defineConfig, devices } from '@playwright/test';
import { config } from './src/config/environment';

/**
 * Playwright Configuration file.
 * Integrates directly with our Environment Manager to dynamically determine base settings
 * such as URLs, timeouts, browsers, viewport sizes, retries, and recording options.
 */
export default defineConfig({
  // Locate Playwright spec tests
  testDir: './src/tests',

  // Set execution timeouts
  timeout: config.timeouts.global,
  expect: {
    timeout: config.timeouts.action,
  },

  // Enforce parallel test runs
  fullyParallel: true,

  // Fail build on CI if test.only is left in code
  forbidOnly: !!process.env.CI,

  // Setup retry attempts
  retries: config.retries,

  // Setup workers
  workers: process.env.CI ? 4 : undefined,

  // Setup reporters (HTML, JSON, JUnit, Allure foundation)
  reporter: [
    ['html', { outputFolder: 'reports/playwright-html', open: 'never' }],
    ['json', { outputFile: 'reports/playwright-report.json' }],
    ['junit', { outputFile: 'reports/playwright-junit.xml' }],
    ['allure-playwright', { outputFolder: 'allure-results' }],
  ],

  // Core configurations shared across projects
  use: {
    baseURL: config.baseUrl,
    actionTimeout: config.timeouts.action,
    navigationTimeout: config.timeouts.navigation,

    // Viewport dimensions
    viewport: config.viewport,

    // Trace, video and screenshot collection settings
    trace: config.trace,
    video: config.video,
    screenshot: config.screenshot,

    // Set bypass CSP and ignore HTTPS errors for dev/testing environments
    bypassCSP: true,
    ignoreHTTPSErrors: true,
  },

  // Supported target browsers and emulations
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
