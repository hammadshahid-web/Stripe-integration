import type { Metadata } from "next";
import { SellerSalesClient } from "@/components/orders/seller-sales-client";
import { ordersCopy } from "@/content/orders";
export const metadata: Metadata = {
  title: ordersCopy.seller.title,
  robots: { index: false, follow: false },
};
export default function SellerSalesPage() {
  return <SellerSalesClient />;
}
