import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { logger } from '../logger/logger';

/**
 * ShippingEstimatorComponent encapsulates the shipping estimation inputs and quotes on the cart page.
 */
export class ShippingEstimatorComponent extends BaseComponent {
  public readonly countrySelect: Locator;
  public readonly stateSelect: Locator;
  public readonly zipInput: Locator;
  public readonly estimateButton: Locator;
  public readonly shippingResults: Locator;

  constructor(page: Page) {
    super(page, page.locator('.shipping'));
    this.countrySelect = this.root.locator('select#CountryId');
    this.stateSelect = this.root.locator('select#StateProvinceId');
    this.zipInput = this.root.locator('input#ZipPostalCode');
    this.estimateButton = this.root.locator('input[name="estimateshipping"], .estimate-shipping-button');
    this.shippingResults = this.root.locator('.shipping-results');
  }

  public async estimateShipping(country: string, stateProvince: string, zipCode: string): Promise<void> {
    logger.info(
      `ShippingEstimatorComponent: Estimating shipping to Country: ${country}, State: ${stateProvince}, Zip: ${zipCode}`
    );

    let isCountrySelected = false;
    try {
      const selectedText = await this.countrySelect.evaluate(
        (el: HTMLSelectElement) => el.options[el.selectedIndex]?.text
      );
      if (selectedText?.trim() === country.trim()) {
        isCountrySelected = true;
      }
    } catch {
      // Ignored
    }

    if (!isCountrySelected) {
      await this.countrySelect.selectOption({ label: country });
    }

    if (stateProvince) {
      try {
        await this.page.waitForFunction(
          (sel) => {
            const el = document.querySelector(sel) as HTMLSelectElement;
            return el && el.options.length > 1;
          },
          'select#StateProvinceId',
          { timeout: 5000 }
        );
      } catch {
        logger.warn('ShippingEstimatorComponent: Timeout waiting for state options to load.');
      }
      await this.stateSelect.selectOption({ label: stateProvince });
    }

    await this.zipInput.fill(zipCode);
    await this.estimateButton.click();

    // Wait for the results to load
    try {
      await this.root.locator('.shipping-option-item, li').first().waitFor({ state: 'visible', timeout: 5000 });
    } catch {
      logger.warn('ShippingEstimatorComponent: Timeout waiting for shipping results to become visible.');
    }
  }

  public async getEstimationResults(): Promise<string> {
    try {
      await this.root.locator('.shipping-option-item, li').first().waitFor({ state: 'visible', timeout: 5000 });
      return (await this.shippingResults.innerText()).trim();
    } catch {
      return '';
    }
  }
}
