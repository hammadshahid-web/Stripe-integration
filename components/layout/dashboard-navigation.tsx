"use client";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { useMe } from "@/hooks/use-me";
import { ROUTES } from "@/config/routes";
import { ordersCopy } from "@/content/orders";

export function DashboardNavigation() {
  const user = useMe().data;
  const copy = ordersCopy.navigation;
  const links = [
    { href: ROUTES.dashboard, label: copy.overview },
    { href: ROUTES.account, label: copy.account },
    ...(user?.role === "BUYER" ? [{ href: ROUTES.purchases, label: copy.purchases }] : []),
    ...(user?.role === "SELLER"
      ? [
          { href: ROUTES.products, label: copy.products },
          { href: ROUTES.sellerSales, label: copy.sales },
          { href: ROUTES.sellerDashboard, label: copy.sellerAccount },
        ]
      : []),
    ...(user?.role === "ADMIN"
      ? [
          { href: ROUTES.adminProducts, label: copy.productReview },
          { href: ROUTES.adminOrders, label: copy.adminOrders },
          { href: ROUTES.adminReports, label: copy.reports },
          { href: ROUTES.adminSellers, label: copy.sellers },
        ]
      : []),
  ];
  return (
    <nav aria-label={copy.label} className="border-b border-border/70 bg-card/30">
      <Container className="flex gap-2 overflow-x-auto py-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="whitespace-nowrap rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {link.label}
          </Link>
        ))}
      </Container>
    </nav>
  );
}
