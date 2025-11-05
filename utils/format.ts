import { format as formatDateFn, parseISO } from "date-fns";

export function formatCurrency(value: number, currency: string = "USD") {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatDate(iso: string) {
  try {
    return formatDateFn(parseISO(iso), "PP");
  } catch {
    return iso;
  }
}
