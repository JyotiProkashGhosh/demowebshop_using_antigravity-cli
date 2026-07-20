/**
 * Coupon represents discount coupon information.
 */
export interface Coupon {
  code: string;
  isValid: boolean;
  discountAmount?: number;
  message?: string;
}
