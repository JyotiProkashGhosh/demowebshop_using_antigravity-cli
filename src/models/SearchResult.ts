import { ProductSummary } from './ProductSummary';

export interface SearchResult {
  readonly keyword: string;
  readonly count: number;
  readonly products: ProductSummary[];
  readonly noResultMessageDisplayed: boolean;
}
export default SearchResult;
