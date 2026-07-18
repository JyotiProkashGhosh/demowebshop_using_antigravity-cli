import { Page } from 'playwright';
import { BasePage } from './base-page';
import { logger } from '../logger/logger';

/**
 * PageFactory implements lazy initialization and single-instance management
 * of Page Objects per page context. This decouples page creation from test logic,
 * promoting clean dependency injection and state management.
 */
export class PageFactory {
  private readonly page: Page;
  private readonly cache: Map<string, BasePage>;

  constructor(page: Page) {
    this.page = page;
    this.cache = new Map<string, BasePage>();
  }

  /**
   * Lazily instantiates or retrieves the cached instance of a page class.
   * @param PageClass Constructor of the Page Object extending BasePage
   * @returns Cached or newly instantiated Page Object
   */
  public getPage<T extends BasePage>(PageClass: new (page: Page) => T): T {
    const key = PageClass.name;
    if (!this.cache.has(key)) {
      logger.debug(`PageFactory: Lazily initializing instance of ${key}`);
      const instance = new PageClass(this.page);
      this.cache.set(key, instance);
    }
    return this.cache.get(key) as T;
  }
}
