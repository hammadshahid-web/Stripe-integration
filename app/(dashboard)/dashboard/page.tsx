import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { DashboardClient } from "./dashboard-client";

export const metadata: Metadata = {
  title: siteConfig.dashboard.title,
  robots: { index: false, follow: false },
};

export default function DashboardPage() {
  return <DashboardClient />;
}
