import { Page, Locator } from 'playwright';

/**
 * BaseComponent is the base class for UI components that are repeated across multiple pages
 * or represent specific self-contained sections of the user interface (e.g., Headers, Footers, Modals).
 *
 * Each component is initialized with a reference to the page and a root locator to scope its actions.
 */
export class BaseComponent {
  protected readonly page: Page;
  protected readonly root: Locator;

  constructor(page: Page, rootLocator: Locator) {
    this.page = page;
    this.root = rootLocator;
  }

  /**
   * Retrieves the root locator of the component.
   */
  public getRootLocator(): Locator {
    return this.root;
  }
}
