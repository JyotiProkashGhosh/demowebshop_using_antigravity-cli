/**
 * GiftCard represents gift card information inside shopping cart.
 */
export interface GiftCard {
  code: string;
  isValid: boolean;
  remainingBalance?: number;
  appliedAmount?: number;
  message?: string;
}
