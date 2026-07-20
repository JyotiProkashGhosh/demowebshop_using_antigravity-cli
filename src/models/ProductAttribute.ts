export interface ProductAttribute {
  readonly id: string; // DOM element ID or name
  readonly type: 'select' | 'radio' | 'checkbox' | 'text' | 'color';
  readonly value: string; // value to select or enter
  readonly label?: string; // option label text
}
export default ProductAttribute;
