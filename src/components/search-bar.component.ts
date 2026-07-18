import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';

/**
 * SearchBarComponent handles the global header search input box and search execution button.
 */
export class SearchBarComponent extends BaseComponent {
  public readonly searchInput: Locator;
  public readonly searchButton: Locator;

  constructor(page: Page) {
    // Scopes to the search box container
    super(page, page.locator('.search-box'));

    this.searchInput = this.root.locator('#small-searchterms');
    this.searchButton = this.root.locator('input[type="submit"]');
  }
}
