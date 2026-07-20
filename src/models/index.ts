import { UserData } from '../data/test-data-factory';

/**
 * Type utility that extracts only credentials fields from UserData.
 */
export type UserCredentials = Pick<UserData, 'email' | 'password'>;

/**
 * Model representing a Product entity in the shop.
 */
export interface ProductModel {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly quantity: number;
}

export * from './RegistrationUser';
export * from './RegistrationResult';
export * from './ValidationMessage';
export * from './SearchCriteria';
export * from './SearchResult';
export * from './Category';
export * from './ProductSummary';
export * from './Manufacturer';
export * from './Product';
export * from './ProductAttribute';
export * from './ProductOption';
export * from './ProductReview';
export * from './PriceInfo';
export * from './CartItem';
export * from './ShoppingCart';
export * from './Wishlist';
export * from './Coupon';
export * from './GiftCard';
export * from './ShippingEstimate';
