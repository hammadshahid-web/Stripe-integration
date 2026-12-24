import type { Metadata } from "next";
import { AdminOrdersClient } from "@/components/orders/admin-orders-client";
import { ordersCopy } from "@/content/orders";
export const metadata: Metadata = {
  title: ordersCopy.admin.title,
  robots: { index: false, follow: false },
};
export default function AdminOrdersPage() {
  return <AdminOrdersClient />;
}
