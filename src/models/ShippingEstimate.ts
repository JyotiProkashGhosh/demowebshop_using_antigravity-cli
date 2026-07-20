/**
 * ShippingEstimate represents shipping cost estimation parameters and result.
 */
export interface ShippingEstimate {
  countryId: string;
  stateProvinceId?: string;
  zipPostalCode: string;
  shippingCost?: number;
  message?: string;
}
