export interface Category {
  readonly name: string;
  readonly urlPath?: string;
  readonly subCategories?: string[];
}
export default Category;
