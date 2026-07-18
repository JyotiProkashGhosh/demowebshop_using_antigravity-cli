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
