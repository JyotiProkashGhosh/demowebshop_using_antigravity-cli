export interface SearchCriteria {
  readonly keyword: string;
  readonly advanced?: boolean;
  readonly categoryId?: string;
  readonly searchSubcategories?: boolean;
  readonly manufacturerId?: string;
  readonly priceFrom?: string;
  readonly priceTo?: string;
  readonly searchInDescription?: boolean;
}
export default SearchCriteria;
