import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page } from 'playwright';
import { Logger } from 'winston';
import { PageFactory } from '../pages/page-factory';
import { logger } from '../logger/logger';

/**
 * CustomWorld extends Cucumber's World to maintain the state of the Playwright
 * browser objects, page factory, and winston logger context throughout the lifecycle
 * of a single test scenario.
 */
export class CustomWorld extends World {
  public browser?: Browser;
  public context?: BrowserContext;
  public page?: Page;
  public pageFactory?: PageFactory;
  public logger: Logger = logger;

  // Scopes arbitrary test state sharing between step definitions safely
  public readonly scenarioContext: Map<string, unknown> = new Map<string, unknown>();

  constructor(options: IWorldOptions) {
    super(options);
  }
}

// Register the custom world constructor with Cucumber
setWorldConstructor(CustomWorld);
export default CustomWorld;
