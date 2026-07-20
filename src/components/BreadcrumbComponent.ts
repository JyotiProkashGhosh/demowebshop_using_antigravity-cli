import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { logger } from '../logger/logger';

/**
 * BreadcrumbComponent encapsulates page category navigation trails.
 */
export class BreadcrumbComponent extends BaseComponent {
  public readonly breadcrumbList: Locator;
  public readonly breadcrumbLinks: Locator;

  constructor(page: Page) {
    // Scopes to breadcrumb navigation
    super(page, page.locator('.breadcrumb'));

    this.breadcrumbList = this.root.locator('ul');
    this.breadcrumbLinks = this.root.locator('ul li a, span a');
  }

  /**
   * Retrieves breadcrumb trails parsed as text array.
   */
  public async getTrail(): Promise<string[]> {
    const linksCount = await this.breadcrumbLinks.count();
    const trail: string[] = [];
    for (let i = 0; i < linksCount; i++) {
      const text = await this.breadcrumbLinks.nth(i).innerText();
      trail.push(text.trim());
    }

    // Add current leaf node text if exists (last item span)
    const currentItem = this.root.locator('ul li strong, li.current-item, span.current-item');
    const hasCurrent = await currentItem.isVisible();
    if (hasCurrent) {
      const text = await currentItem.innerText();
      trail.push(text.trim());
    }
    return trail;
  }

  /**
   * Click breadcrumb step matching name.
   */
  public async clickStep(name: string): Promise<void> {
    logger.info(`BreadcrumbComponent: Clicking step: ${name}`);
    const link = this.root.locator('a', { hasText: name }).first();
    await link.click();
  }
}
export default BreadcrumbComponent;
