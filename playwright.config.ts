import { defineConfig, devices } from '@playwright/test';
import { config } from './src/config/environment';
import * as path from 'path';

export const STORAGE_STATE = path.join(__dirname, 'playwright/.auth/user.json');

/**
 * Playwright Configuration file adhering to playwright-e2e.SKILL.md standards:
 * - Native spec detection (*.spec.ts)
 * - Parallel execution enabled
 * - StorageState authentication setup project
 * - Web-first timeouts, traces, screenshots, and multi-browser projects
 */
export default defineConfig({
  testDir: './src/tests',
  testMatch: ['**/*.setup.ts', '**/*.spec.ts'],

  // Execution timeouts
  timeout: config.timeouts.global,
  expect: {
    timeout: config.timeouts.action,
  },

  // Enforce parallel test runs & retry configuration
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,

  // Multi-reporter configuration (HTML, JSON, JUnit, Allure)
  reporter: [
    ['html', { outputFolder: 'reports/playwright-html', open: 'never' }],
    ['json', { outputFile: 'reports/playwright-report.json' }],
    ['junit', { outputFile: 'reports/playwright-junit.xml' }],
    process.env.CI ? ['github'] : ['list'],
  ],

  // Core configurations shared across projects
  use: {
    baseURL: config.baseUrl,
    actionTimeout: config.timeouts.action,
    navigationTimeout: config.timeouts.navigation,

    viewport: config.viewport,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',

    bypassCSP: true,
    ignoreHTTPSErrors: true,
  },

  // Project setup & multi-browser configurations
  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: STORAGE_STATE,
      },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        storageState: STORAGE_STATE,
      },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        storageState: STORAGE_STATE,
      },
      dependencies: ['setup'],
    },
  ],
});
