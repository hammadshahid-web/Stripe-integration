"use client";
import { Container } from "@/components/shared/container";
import { H1, P } from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { OrderStatusBadge } from "@/components/orders/order-status-badge";
import { ordersCopy } from "@/content/orders";
import { formatCents } from "@/lib/money";
import { usePurchases, useResendOrderDownload } from "@/hooks/use-orders";

export function PurchasesClient() {
  const query = usePurchases();
  const resend = useResendOrderDownload();
  const copy = ordersCopy.purchases;
  return (
    <main id="main-content" className="py-12">
      <Container className="space-y-6">
        <header>
          <H1 className="text-3xl">{copy.title}</H1>
          <P className="mt-2 text-muted-foreground">{copy.description}</P>
        </header>
        {query.isLoading ? (
          <div aria-busy="true" className="space-y-3">
            <p className="sr-only">{copy.loading}</p>
            {Array.from({ length: 4 }, (_, i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))}
          </div>
        ) : null}
        {query.isError ? (
          <p role="alert" className="rounded-lg border border-destructive/40 p-4 text-destructive">
            {copy.error}
          </p>
        ) : null}
        {query.data?.items.length === 0 ? (
          <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
            {copy.empty}
          </p>
        ) : null}
        {query.data?.items.length ? (
          <div className="overflow-hidden rounded-xl border">
            <div className="divide-y md:hidden">
              {query.data.items.map((order) => (
                <article key={order.id} className="space-y-3 p-4">
                  <h2 className="font-semibold">{order.productTitle}</h2>
                  <p>{formatCents(order.priceInCents, order.currency.toUpperCase())}</p>
                  <OrderStatusBadge status={order.status} />
                  <p className="text-sm text-muted-foreground">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={!order.canDownload || resend.isPending}
                    onClick={() => resend.mutate(order.id)}
                  >
                    {copy.action}
                  </Button>
                </article>
              ))}
            </div>
            <table className="hidden w-full text-left text-sm md:table">
              <thead className="bg-muted/60">
                <tr>
                  <th className="p-3">{copy.product}</th>
                  <th>{copy.amount}</th>
                  <th>{copy.status}</th>
                  <th>{copy.date}</th>
                  <th className="p-3">{copy.action}</th>
                </tr>
              </thead>
              <tbody>
                {query.data.items.map((order) => (
                  <tr key={order.id} className="border-t">
                    <td className="p-3 font-medium">{order.productTitle}</td>
                    <td>{formatCents(order.priceInCents, order.currency.toUpperCase())}</td>
                    <td>
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="p-3">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={!order.canDownload || resend.isPending}
                        onClick={() => resend.mutate(order.id)}
                      >
                        {copy.action}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </Container>
    </main>
  );
}
