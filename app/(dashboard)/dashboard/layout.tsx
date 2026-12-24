import type { ReactNode } from "react";
import { DashboardNavigation } from "@/components/layout/dashboard-navigation";
export const metadata = { robots: { index: false, follow: false } };
export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <DashboardNavigation />
      {children}
    </>
  );
}
