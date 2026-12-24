"use client";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { H1, H2, P } from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { OrderStatusBadge } from "@/components/orders/order-status-badge";
import { ordersCopy } from "@/content/orders";
import { useDashboardLink } from "@/hooks/use-seller";
import { useSellerSales, useSellerStats } from "@/hooks/use-orders";
import { formatCents } from "@/lib/money";

export function SellerSalesClient() {
  const stats = useSellerStats();
  const sales = useSellerSales();
  const dashboard = useDashboardLink();
  const copy = ordersCopy.seller;
  const currency = sales.data?.items[0]?.currency.toUpperCase() ?? "USD";
  const cards = stats.data
    ? ([
        [copy.gross, stats.data.gross],
        [copy.fees, stats.data.platformFees],
        [copy.net, stats.data.net],
        [copy.refunded, stats.data.refunded],
        [copy.count, stats.data.orderCount],
      ] as const)
    : [];
  const max = Math.max(1, ...(stats.data?.last30Days.map((item) => item.gross) ?? []));
  return (
    <main id="main-content" className="py-12">
      <Container className="space-y-7">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <H1 className="text-3xl">{copy.title}</H1>
            <P className="mt-2 text-muted-foreground">{copy.description}</P>
          </div>
          <Button
            variant="outline"
            onClick={() => dashboard.mutate()}
            disabled={dashboard.isPending}
          >
            {dashboard.isPending ? copy.opening : copy.openStripe}
          </Button>
        </header>
        <p className="rounded-lg border bg-muted/30 p-4 text-sm text-muted-foreground">
          {copy.payouts}
        </p>
        {stats.isLoading || sales.isLoading ? (
          <div aria-busy="true" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {Array.from({ length: 5 }, (_, i) => (
              <Skeleton key={i} className="h-24" />
            ))}
            <span className="sr-only">{copy.loading}</span>
          </div>
        ) : null}
        {stats.isError || sales.isError ? (
          <p role="alert" className="rounded border border-destructive/40 p-4 text-destructive">
            {copy.error}
          </p>
        ) : null}
        {stats.data ? (
          <section aria-label={copy.title} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {cards.map(([label, amount]) => (
              <div className="rounded-xl border bg-card p-4" key={label}>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="mt-2 text-xl font-semibold">
                  {label === copy.count ? amount : formatCents(amount, currency)}
                </p>
              </div>
            ))}
          </section>
        ) : null}
        {stats.data ? (
          <section className="space-y-4 rounded-xl border bg-card p-5">
            <H2 className="text-xl">{copy.recent}</H2>
            <div className="flex h-44 items-end gap-1" role="img" aria-label={copy.recent}>
              {stats.data.last30Days.map((item) => (
                <div
                  key={item.date}
                  title={`${item.date}: ${formatCents(item.gross, currency)}`}
                  className="flex-1 rounded-t bg-primary/70 hover:bg-primary"
                  style={{ height: `${Math.max(3, (item.gross / max) * 100)}%` }}
                />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              {stats.data.last30Days[0]?.date} — {stats.data.last30Days.at(-1)?.date}
            </p>
          </section>
        ) : null}
        {sales.data?.items.length ? (
          <section className="space-y-3">
            <H2 className="text-xl">{copy.title}</H2>
            <div className="divide-y overflow-hidden rounded-xl border md:hidden">
              {sales.data.items.map((order) => (
                <article key={order.id} className="space-y-2 p-4">
                  <h3 className="font-medium">{order.productTitle}</h3>
                  <p>{formatCents(order.priceInCents, order.currency.toUpperCase())}</p>
                  <p className="text-sm text-muted-foreground">
                    {copy.fee}: {formatCents(order.platformFee, order.currency.toUpperCase())}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {copy.sellerAmount}:{" "}
                    {formatCents(order.sellerAmount, order.currency.toUpperCase())}
                  </p>
                  <OrderStatusBadge status={order.status} />
                  <p className="text-xs text-muted-foreground">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </article>
              ))}
            </div>
            <div className="hidden overflow-x-auto rounded-xl border md:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/60">
                  <tr>
                    <th className="p-3">{copy.product}</th>
                    <th>{copy.price}</th>
                    <th>{copy.fee}</th>
                    <th>{copy.sellerAmount}</th>
                    <th>{copy.status}</th>
                    <th>{copy.date}</th>
                  </tr>
                </thead>
                <tbody>
                  {sales.data.items.map((order) => (
                    <tr className="border-t" key={order.id}>
                      <td className="p-3">{order.productTitle}</td>
                      <td>{formatCents(order.priceInCents, order.currency.toUpperCase())}</td>
                      <td>{formatCents(order.platformFee, order.currency.toUpperCase())}</td>
                      <td>{formatCents(order.sellerAmount, order.currency.toUpperCase())}</td>
                      <td>
                        <OrderStatusBadge status={order.status} />
                      </td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : sales.data ? (
          <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
            {copy.empty}
          </p>
        ) : null}
        <Button variant="link" nativeButton={false} render={<Link href="/dashboard/products" />}>
          {copy.manageProducts}
        </Button>
      </Container>
    </main>
  );
}
