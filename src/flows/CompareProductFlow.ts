import { Page } from 'playwright';
import { PageFactory } from '../pages/page-factory';
import { ProductPage } from '../pages/ProductPage';
import { CompareProductsPage } from '../pages/CompareProductsPage';
import { logger } from '../logger/logger';

/**
 * CompareProductFlow coordinates adding and removing products in comparison grids.
 */
export class CompareProductFlow {
  private readonly pageFactory: PageFactory;

  constructor(page: Page, pageFactory: PageFactory) {
    this.pageFactory = pageFactory;
    logger.debug(`CompareProductFlow: Initialized on URL: ${page.url()}`);
  }

  /**
   * Directly navigates to details of each product path, clicks Compare,
   * then opens the comparison table.
   */
  public async compareProducts(productPaths: string[]): Promise<void> {
    logger.info(`CompareProductFlow: Comparing products: ${JSON.stringify(productPaths)}`);
    const productPage = this.pageFactory.getPage(ProductPage);

    for (const path of productPaths) {
      await productPage.openProduct(path);
      await productPage.clickCompare();
    }

    const comparePage = this.pageFactory.getPage(CompareProductsPage);
    await comparePage.open();
  }

  /**
   * Removes product from comparison grid.
   */
  public async removeComparedProducts(productName: string): Promise<void> {
    logger.info(`CompareProductFlow: Removing product from comparison page: ${productName}`);
    const comparePage = this.pageFactory.getPage(CompareProductsPage);
    await comparePage.removeProduct(productName);
  }
}
export default CompareProductFlow;
