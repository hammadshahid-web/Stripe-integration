export function dollarsToCents(value: string): number {
  const input = value.trim();
  if (!/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/.test(input))
    throw new Error("Enter a valid amount with up to two decimal places.");
  const [whole, decimal = ""] = input.split(".");
  const cents = BigInt(whole) * BigInt(100) + BigInt((decimal + "00").slice(0, 2));
  if (cents > BigInt(Number.MAX_SAFE_INTEGER)) throw new Error("Amount is too large.");
  return Number(cents);
}
export function formatCents(cents: number, currency = "USD"): string {
  if (!Number.isSafeInteger(cents)) throw new Error("Amount must be a safe integer in cents.");
  return new Intl.NumberFormat(undefined, { style: "currency", currency }).format(cents / 100);
}
