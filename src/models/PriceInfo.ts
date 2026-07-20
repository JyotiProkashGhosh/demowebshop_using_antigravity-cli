export interface PriceInfo {
  readonly price: number;
  readonly priceText: string;
  readonly oldPrice?: number;
  readonly oldPriceText?: string;
}
export default PriceInfo;
