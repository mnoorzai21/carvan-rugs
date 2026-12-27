export function formatPrice(price: number | string | null, showPrice: boolean) {
  if (!showPrice) return "Call for price";
  if (price == null) return "Price on request";
  return `$${Number(price).toLocaleString("en-US")}`;
}