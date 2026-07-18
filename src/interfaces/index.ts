import { Locator } from 'playwright';

/**
 * Interface representing a generic page action handler.
 */
export interface IActionHandler {
  click(locator: Locator): Promise<void>;
  fill(locator: Locator, text: string): Promise<void>;
}

/**
 * Interface representing a UI Component with a root locator.
 */
export interface IUIComponent {
  getRootLocator(): Locator;
}
