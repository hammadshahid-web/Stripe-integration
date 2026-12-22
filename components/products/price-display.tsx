import { formatCents } from "@/lib/money";
import { productCopy } from "@/content/products";

export function PriceDisplay({ cents, currency = "USD" }: { cents: number; currency?: string }) {
  if (!Number.isSafeInteger(cents) || cents < 0) return <span>{productCopy.unavailablePrice}</span>;
  return <span>{formatCents(cents, currency.toUpperCase())}</span>;
}
