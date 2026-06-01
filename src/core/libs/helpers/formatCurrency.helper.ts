export function formatCurrency(
  value: number,
  currency = "VND",
  locale = "vi-VN",
) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}
