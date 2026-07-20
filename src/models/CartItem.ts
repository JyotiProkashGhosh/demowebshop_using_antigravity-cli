import { Product } from './Product';
import { ProductOption } from './ProductOption';

/**
 * CartItem represents a single item inside the shopping cart.
 */
export interface CartItem {
  id?: string;
  product: Product;
  quantity: number;
  options?: ProductOption;
  subtotal?: number;
}
