import { CartItem } from './CartItem';

/**
 * ShoppingCart represents the overall shopping cart data.
 */
export interface ShoppingCart {
  items: CartItem[];
  subtotal: number;
  discount?: number;
  tax?: number;
  shipping?: number;
  total: number;
}
