import { ProductAttribute } from './ProductAttribute';

export interface ProductOption {
  readonly quantity: number;
  readonly attributes?: ProductAttribute[];
}
export default ProductOption;
