import * as dotenv from 'dotenv';
import * as path from 'path';

// Load environment variables from .env file
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export interface AppConfig {
  readonly env: string;
  readonly baseUrl: string;
  readonly apiBaseUrl: string;
  readonly browser: 'chromium' | 'firefox' | 'webkit';
  readonly headless: boolean;
  readonly slowMo: number;
  readonly viewport: {
    readonly width: number;
    readonly height: number;
  };
  readonly timeouts: {
    readonly global: number;
    readonly action: number;
    readonly navigation: number;
  };
  readonly retries: number;
  readonly trace: 'on' | 'off' | 'retain-on-failure';
  readonly video: 'on' | 'off' | 'retain-on-failure';
  readonly screenshot: 'on' | 'off' | 'only-on-failure';
  readonly logLevel: 'error' | 'warn' | 'info' | 'debug';
  readonly credentials: {
    readonly user: {
      readonly email: string;
      readonly pass: string;
    };
    readonly admin: {
      readonly email: string;
      readonly pass: string;
    };
  };
  readonly api: {
    readonly key: string;
    readonly token: string;
  };
}

/**
 * EnvironmentManager resolves, validates, and acts as a single-source-of-truth
 * for framework configurations across different testing environments.
 */
class EnvironmentManager {
  private static instance: AppConfig;

  private constructor() {}

  /**
   * Returns the Singleton instance of the application configuration.
   */
  public static getConfig(): AppConfig {
    if (!EnvironmentManager.instance) {
      EnvironmentManager.instance = EnvironmentManager.loadConfig();
    }
    return EnvironmentManager.instance;
  }

  private static loadConfig(): AppConfig {
    const env = process.env.NODE_ENV || 'qa';
    const baseUrl = process.env.BASE_URL || 'https://demowebshop.tricentis.com/';
    const apiBaseUrl = process.env.API_BASE_URL || 'https://demowebshop.tricentis.com/api';

    const browser = (process.env.BROWSER || 'chromium').toLowerCase() as 'chromium' | 'firefox' | 'webkit';
    if (!['chromium', 'firefox', 'webkit'].includes(browser)) {
      throw new Error(`Unsupported BROWSER value: ${browser}. Supported values are: chromium, firefox, webkit.`);
    }

    const headless = process.env.HEADLESS !== 'false';
    const slowMo = parseInt(process.env.SLOW_MO || '0', 10);

    const viewportWidth = parseInt(process.env.VIEWPORT_WIDTH || '1280', 10);
    const viewportHeight = parseInt(process.env.VIEWPORT_HEIGHT || '720', 10);

    const globalTimeout = parseInt(process.env.GLOBAL_TIMEOUT || '60000', 10);
    const actionTimeout = parseInt(process.env.ACTION_TIMEOUT || '15000', 10);
    const navigationTimeout = parseInt(process.env.NAVIGATION_TIMEOUT || '30000', 10);

    const retries = parseInt(process.env.RETRIES || '1', 10);

    const trace = (process.env.PLAYWRIGHT_TRACE || 'retain-on-failure') as 'on' | 'off' | 'retain-on-failure';
    const video = (process.env.PLAYWRIGHT_VIDEO || 'retain-on-failure') as 'on' | 'off' | 'retain-on-failure';
    const screenshot = (process.env.PLAYWRIGHT_SCREENSHOT || 'only-on-failure') as 'on' | 'off' | 'only-on-failure';

    const logLevel = (process.env.LOG_LEVEL || 'info').toLowerCase() as 'error' | 'warn' | 'info' | 'debug';

    const userEmail = process.env.TEST_USER_EMAIL || '';
    const userPassword = process.env.TEST_USER_PASSWORD || '';
    const adminEmail = process.env.TEST_ADMIN_EMAIL || '';
    const adminPassword = process.env.TEST_ADMIN_PASSWORD || '';

    const apiKey = process.env.API_KEY || '';
    const apiToken = process.env.API_TOKEN || '';

    return {
      env,
      baseUrl,
      apiBaseUrl,
      browser,
      headless,
      slowMo,
      viewport: {
        width: viewportWidth,
        height: viewportHeight,
      },
      timeouts: {
        global: globalTimeout,
        action: actionTimeout,
        navigation: navigationTimeout,
      },
      retries,
      trace,
      video,
      screenshot,
      logLevel,
      credentials: {
        user: {
          email: userEmail,
          pass: userPassword,
        },
        admin: {
          email: adminEmail,
          pass: adminPassword,
        },
      },
      api: {
        key: apiKey,
        token: apiToken,
      },
    };
  }
}

export const config: AppConfig = EnvironmentManager.getConfig();
