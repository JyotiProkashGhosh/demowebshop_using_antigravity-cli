import { CartItem } from './CartItem';

/**
 * Wishlist represents the overall wishlist items.
 */
export interface Wishlist {
  items: CartItem[];
  totalItems: number;
}
