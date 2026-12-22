import { Suspense } from "react";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { EmptyState } from "@/components/products/empty-state";
import { PriceDisplay } from "@/components/products/price-display";
import { ProductStatusBadge } from "@/components/products/product-status-badge";
import { productCopy } from "@/content/products";
import { ROUTES } from "@/config/routes";
import { getMyProducts, type ProductStatus } from "@/services/products.service";
import { getSeller } from "@/services/sellers.service";

export const metadata = { robots: { index: false, follow: false } };
const statuses: ProductStatus[] = ["DRAFT", "PENDING_REVIEW", "PUBLISHED", "REJECTED", "ARCHIVED"];

type SearchParams = Promise<{ page?: string; status?: string }>;

export default function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<LoadingProducts />}>
      <ProductsContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ProductsContent({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const requestedPage = Number(params.page ?? "1");
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const status = statuses.find((item) => item === params.status);
  const { getToken } = await auth();
  const token = await getToken();
  const result = await Promise.all([
    getMyProducts(token, page, status),
    getSeller(token).catch(() => null),
  ]).then(
    ([data, seller]) => ({ data, seller }),
    () => null,
  );

  if (!result) {
    return (
      <main className="mx-auto max-w-5xl space-y-4 px-6 py-12" role="alert">
        <h1 className="text-3xl font-semibold">{productCopy.title}</h1>
        <p className="text-destructive">{productCopy.error}</p>
        <Link className="underline" href={ROUTES.products}>
          {productCopy.retry}
        </Link>
      </main>
    );
  }

  const { data, seller } = result;
  const pageCount = Math.max(1, Math.ceil(data.total / data.pageSize));
  function hrefFor(nextPage: number, nextStatus = status) {
    const query = new URLSearchParams();
    if (nextPage > 1) query.set("page", String(nextPage));
    if (nextStatus) query.set("status", nextStatus);
    return `${ROUTES.products}${query.size ? `?${query.toString()}` : ""}`;
  }

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-6 py-12">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">{productCopy.title}</h1>
          <p className="text-muted-foreground">{productCopy.description}</p>
        </div>
        <Link
          className="rounded-md bg-primary px-4 py-2 text-primary-foreground"
          href={ROUTES.newProduct}
        >
          {productCopy.create}
        </Link>
      </header>
      {seller && !seller.chargesEnabled ? (
        <p className="rounded-lg border border-amber-500/40 p-4">
          {productCopy.stripeRequired}{" "}
          <Link className="underline" href={ROUTES.sellerDashboard}>
            {productCopy.finishStripe}
          </Link>
        </p>
      ) : null}
      <nav aria-label={productCopy.filters.label} className="flex flex-wrap gap-2">
        <Link
          aria-current={!status ? "page" : undefined}
          className="rounded-md border px-3 py-2 text-sm aria-[current=page]:bg-muted"
          href={hrefFor(1, undefined)}
        >
          {productCopy.filters.all}
        </Link>
        {statuses.map((item) => (
          <Link
            aria-current={status === item ? "page" : undefined}
            className="rounded-md border px-3 py-2 text-sm aria-[current=page]:bg-muted"
            href={hrefFor(1, item)}
            key={item}
          >
            {productCopy.statuses[item]}
          </Link>
        ))}
      </nav>

      {data.items.length === 0 ? (
        <EmptyState
          title={productCopy.empty}
          action={productCopy.create}
          href={ROUTES.newProduct}
        />
      ) : (
        <>
          <div className="grid gap-3 md:hidden">
            {data.items.map((product) => (
              <article key={product.id} className="space-y-2 rounded-lg border p-4">
                <Link href={`${ROUTES.products}/${product.id}`} className="font-medium underline">
                  {product.title}
                </Link>
                <p>
                  <PriceDisplay cents={product.priceInCents} currency={product.currency} />
                </p>
                <ProductStatusBadge status={product.status} />
                <p className="text-sm text-muted-foreground">
                  {productCopy.updated}: {new Date(product.updatedAt).toLocaleDateString()}
                </p>
              </article>
            ))}
          </div>
          <div className="hidden overflow-x-auto rounded-lg border md:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr>
                  <th className="p-3">{productCopy.name}</th>
                  <th>{productCopy.price}</th>
                  <th>{productCopy.statusLabel}</th>
                  <th>{productCopy.updated}</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((product) => (
                  <tr className="border-t" key={product.id}>
                    <td className="p-3">
                      <Link href={`${ROUTES.products}/${product.id}`} className="underline">
                        {product.title}
                      </Link>
                    </td>
                    <td>
                      <PriceDisplay cents={product.priceInCents} currency={product.currency} />
                    </td>
                    <td>
                      <ProductStatusBadge status={product.status} />
                    </td>
                    <td>{new Date(product.updatedAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <nav
            aria-label={productCopy.filters.pagination}
            className="flex items-center justify-between gap-4"
          >
            {data.page > 1 ? (
              <Link className="rounded border px-3 py-2" href={hrefFor(data.page - 1)}>
                {productCopy.filters.previous}
              </Link>
            ) : (
              <span />
            )}
            <p aria-live="polite" className="text-sm text-muted-foreground">
              {productCopy.filters.page} {data.page} {productCopy.filters.of} {pageCount}
            </p>
            {data.page < pageCount ? (
              <Link className="rounded border px-3 py-2" href={hrefFor(data.page + 1)}>
                {productCopy.filters.next}
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </>
      )}
      <Link className="underline" href={ROUTES.sellerDashboard}>
        {productCopy.sellerDashboard}
      </Link>
    </main>
  );
}

function LoadingProducts() {
  return (
    <main className="mx-auto max-w-5xl space-y-6 px-6 py-12" aria-busy="true" aria-live="polite">
      <div className="h-10 w-48 animate-pulse rounded bg-muted" />
      <div className="h-10 w-full animate-pulse rounded bg-muted/70" />
      <div className="h-48 animate-pulse rounded-lg border bg-muted/50" />
      <span className="sr-only">{productCopy.loading}</span>
    </main>
  );
}
