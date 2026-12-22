import type { Metadata } from "next";
import { SellerDashboardClient } from "./seller-dashboard-client";
import { sellerCopy } from "@/content/seller";

export const metadata: Metadata = {
  title: sellerCopy.page.title,
  robots: { index: false, follow: false },
};

export default function SellerDashboardPage() {
  return <SellerDashboardClient />;
}
