import type { Metadata } from "next";
import { PurchasesClient } from "@/components/orders/purchases-client";
import { ordersCopy } from "@/content/orders";
export const metadata: Metadata = {
  title: ordersCopy.purchases.title,
  robots: { index: false, follow: false },
};
export default function PurchasesPage() {
  return <PurchasesClient />;
}
