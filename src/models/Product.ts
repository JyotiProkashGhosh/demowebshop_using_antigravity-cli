import { PriceInfo } from './PriceInfo';
import { ProductReview } from './ProductReview';

export interface Product {
  readonly id: string;
  readonly name: string;
  readonly urlPath: string;
  readonly sku?: string;
  readonly shortDescription?: string;
  readonly description?: string;
  readonly categoryName?: string;
  readonly manufacturerName?: string;
  readonly isAvailable?: boolean;
  readonly stockMessage?: string;
  readonly specifications?: Record<string, string>;
  readonly priceInfo?: PriceInfo;
  readonly reviews?: ProductReview[];
}
export default Product;
