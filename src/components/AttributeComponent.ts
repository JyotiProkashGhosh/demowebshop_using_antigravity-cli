import { Page, Locator } from 'playwright';
import { BaseComponent } from './base-component';
import { ProductAttribute } from '../models/ProductAttribute';
import { logger } from '../logger/logger';

/**
 * AttributeComponent handles dynamic product options (Size, Color, Custom Text).
 */
export class AttributeComponent extends BaseComponent {
  constructor(page: Page) {
    // Scopes to product attributes list block
    super(page, page.locator('.attributes'));
  }

  /**
   * Selects a size or option from a standard select dropdown.
   */
  public async selectDropdown(attributeIdOrLabelText: string, value: string): Promise<void> {
    logger.info(
      `AttributeComponent: Selecting dropdown attribute "${attributeIdOrLabelText}" with option value: "${value}"`
    );

    // We locate the select dropdown inside the attributes box
    // Check if attributeIdOrLabelText matches ID (e.g. "product_attribute_") or has label name
    let selectLocator: Locator;
    if (attributeIdOrLabelText.startsWith('product_attribute_') || attributeIdOrLabelText.match(/^\d+$/)) {
      const id = attributeIdOrLabelText.startsWith('product_attribute_')
        ? attributeIdOrLabelText
        : `product_attribute_${attributeIdOrLabelText}`;
      selectLocator = this.root.locator(`select[id="${id}"]`);
    } else {
      // Find row having label text
      const attributeRow = this.root.locator('dt', { hasText: attributeIdOrLabelText }).locator('..');
      selectLocator = attributeRow.locator('select');
    }

    // Select option by value or by label text
    if (value.match(/^\d+$/)) {
      await selectLocator.selectOption(value);
    } else {
      await selectLocator.selectOption({ label: value });
    }
  }

  /**
   * Selects a color square from the color attribute list.
   */
  public async selectColorSquare(attributeIdOrLabelText: string, colorName: string): Promise<void> {
    logger.info(`AttributeComponent: Selecting color square "${colorName}" for attribute: ${attributeIdOrLabelText}`);

    let colorListLocator: Locator;
    if (attributeIdOrLabelText.startsWith('product_attribute_') || attributeIdOrLabelText.match(/^\d+$/)) {
      const id = attributeIdOrLabelText.startsWith('product_attribute_')
        ? attributeIdOrLabelText
        : `product_attribute_${attributeIdOrLabelText}`;
      colorListLocator = this.root.locator(`ul[id="${id}"]`);
    } else {
      const attributeRow = this.root.locator('dt', { hasText: attributeIdOrLabelText }).locator('..');
      colorListLocator = attributeRow.locator('ul');
    }

    // Locate span.color-container or span.color matching title or class
    // In NopCommerce, color squares are usually in `li span.color-container` or `span` with title or background
    const square = colorListLocator
      .locator('span.color, span.color-container', { hasText: colorName })
      .or(colorListLocator.locator(`span[title*="${colorName}"]`))
      .or(colorListLocator.locator(`a`, { hasText: colorName }))
      .first();

    await square.click();
  }

  /**
   * Selects a radio button option matching label text.
   */
  public async selectRadioOption(attributeIdOrLabelText: string, optionLabel: string): Promise<void> {
    logger.info(`AttributeComponent: Selecting radio option "${optionLabel}"`);

    const idOrName = attributeIdOrLabelText.startsWith('product_attribute_')
      ? attributeIdOrLabelText
      : `product_attribute_${attributeIdOrLabelText}`;

    let radioInput = this.root.locator(`input[name="${idOrName}"][type="radio"]`);
    if ((await radioInput.count()) === 0) {
      const attributeRow = this.root.locator('dt', { hasText: attributeIdOrLabelText }).locator('..');
      radioInput = attributeRow.locator('input[type="radio"]');
    }

    const count = await radioInput.count();
    for (let i = 0; i < count; i++) {
      const radio = radioInput.nth(i);
      const id = await radio.getAttribute('id');
      if (id) {
        const label = this.root.locator(`label[for="${id}"]`);
        if (await label.isVisible()) {
          const labelText = await label.innerText();
          if (labelText.toLowerCase().includes(optionLabel.toLowerCase())) {
            await radio.click();
            return;
          }
        }
      }
    }
    throw new Error(`AttributeComponent: Radio option "${optionLabel}" not found.`);
  }

  /**
   * Toggles checkbox attributes state.
   */
  public async selectCheckbox(attributeIdOrLabelText: string, optionLabel: string, check = true): Promise<void> {
    logger.info(`AttributeComponent: Setting checkbox option "${optionLabel}" state to: ${check}`);

    const idOrName = attributeIdOrLabelText.startsWith('product_attribute_')
      ? attributeIdOrLabelText
      : `product_attribute_${attributeIdOrLabelText}`;

    let checkboxInput = this.root.locator(`input[name="${idOrName}"][type="checkbox"]`);
    if ((await checkboxInput.count()) === 0) {
      const attributeRow = this.root.locator('dt', { hasText: attributeIdOrLabelText }).locator('..');
      checkboxInput = attributeRow.locator('input[type="checkbox"]');
    }

    const count = await checkboxInput.count();
    for (let i = 0; i < count; i++) {
      const checkbox = checkboxInput.nth(i);
      const id = await checkbox.getAttribute('id');
      if (id) {
        const label = this.root.locator(`label[for="${id}"]`);
        if (await label.isVisible()) {
          const labelText = await label.innerText();
          if (labelText.toLowerCase().includes(optionLabel.toLowerCase())) {
            const isChecked = await checkbox.isChecked();
            if (isChecked !== check) {
              await checkbox.click();
            }
            return;
          }
        }
      }
    }
    throw new Error(`AttributeComponent: Checkbox option "${optionLabel}" not found.`);
  }

  /**
   * Fills standard text box options.
   */
  public async fillCustomText(attributeIdOrLabelText: string, text: string): Promise<void> {
    logger.info(`AttributeComponent: Entering custom text for attribute "${attributeIdOrLabelText}": ${text}`);

    let textInput: Locator;
    if (attributeIdOrLabelText.startsWith('product_attribute_') || attributeIdOrLabelText.match(/^\d+$/)) {
      const id = attributeIdOrLabelText.startsWith('product_attribute_')
        ? attributeIdOrLabelText
        : `product_attribute_${attributeIdOrLabelText}`;
      textInput = this.root.locator(`input[id="${id}"], textarea[id="${id}"]`);
    } else {
      const attributeRow = this.root.locator('dt', { hasText: attributeIdOrLabelText }).locator('..');
      textInput = attributeRow.locator('input[type="text"], textarea');
    }

    await textInput.fill(text);
  }

  /**
   * Fills list of configurations sequentially.
   */
  public async fillAttributes(attributes: ProductAttribute[]): Promise<void> {
    for (const attr of attributes) {
      if (attr.type === 'select') {
        await this.selectDropdown(attr.id, attr.value);
      } else if (attr.type === 'color') {
        await this.selectColorSquare(attr.id, attr.value);
      } else if (attr.type === 'radio') {
        await this.selectRadioOption(attr.id, attr.value);
      } else if (attr.type === 'checkbox') {
        await this.selectCheckbox(attr.id, attr.value, true);
      } else if (attr.type === 'text') {
        await this.fillCustomText(attr.id, attr.value);
      }
    }
  }
}
export default AttributeComponent;
