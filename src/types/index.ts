/**
 * Global shared types for the test automation framework.
 */

export type Environment = 'dev' | 'qa' | 'staging' | 'production';

export type BrowserType = 'chromium' | 'firefox' | 'webkit';

export type LogLevel = 'error' | 'warn' | 'info' | 'debug';

export interface SearchCriteria {
  readonly term: string;
  readonly minPrice?: number;
  readonly maxPrice?: number;
}
