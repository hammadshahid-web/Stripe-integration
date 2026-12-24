import { ordersCopy } from "@/content/orders";
import type { OrderStatus } from "@/services/orders.service";
export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const style =
    status === "DISPUTED"
      ? "border-destructive/40 bg-destructive/10 text-destructive"
      : status === "PAID"
        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
        : "border-border bg-muted text-muted-foreground";
  return (
    <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${style}`}>
      {ordersCopy.status[status]}
    </span>
  );
}
