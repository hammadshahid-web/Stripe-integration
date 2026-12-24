import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/products/product-card";
import { Container } from "@/components/shared/container";
import { H1, P } from "@/components/shared/typography";
import { storefrontCopy } from "@/content/storefront";
import { getCatalogServer } from "@/services/catalog.service";

export const metadata: Metadata = {
  title: storefrontCopy.catalog.title,
  description: storefrontCopy.catalog.description,
};
type Params = Promise<{ q?: string; sort?: string; page?: string }>;
const sorts = ["newest", "price-asc", "price-desc"] as const;

export default async function CatalogPage({ searchParams }: { searchParams: Params }) {
  const params = await searchParams;
  const q = (params.q ?? "").trim().slice(0, 100);
  const sort = sorts.includes(params.sort as (typeof sorts)[number]) ? params.sort! : "newest";
  const rawPage = Number(params.page ?? "1");
  const page = Number.isSafeInteger(rawPage) && rawPage > 0 ? Math.min(rawPage, 100_000) : 1;
  const query = new URLSearchParams({ page: String(page), sort });
  if (q) query.set("q", q);
  const data = await getCatalogServer(query);
  const pageCount = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;
  const href = (nextPage: number) => {
    const next = new URLSearchParams({ page: String(nextPage), sort });
    if (q) next.set("q", q);
    return `/products?${next}`;
  };
  const copy = storefrontCopy.catalog;
  return (
    <main id="main-content" className="py-12 sm:py-16">
      <Container className="space-y-8">
        <header className="space-y-3">
          <H1>{copy.title}</H1>
          <P className="max-w-2xl text-muted-foreground">{copy.description}</P>
        </header>
        <form
          action="/products"
          method="get"
          className="grid gap-3 rounded-xl border bg-card p-4 sm:grid-cols-[1fr_auto]"
        >
          <label className="sr-only" htmlFor="catalog-query">
            {copy.searchLabel}
          </label>
          <input
            id="catalog-query"
            name="q"
            defaultValue={q}
            placeholder={copy.searchPlaceholder}
            className="h-11 rounded-md border bg-background px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <label className="sr-only" htmlFor="catalog-sort">
            {copy.sortLabel}
          </label>
          <select
            id="catalog-sort"
            name="sort"
            defaultValue={sort}
            className="h-11 rounded-md border bg-background px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="newest">{copy.newest}</option>
            <option value="price-asc">{copy.priceAsc}</option>
            <option value="price-desc">{copy.priceDesc}</option>
          </select>
          <button className="h-11 rounded-md bg-primary px-5 font-medium text-primary-foreground sm:col-span-2 sm:justify-self-end">
            {copy.searchButton}
          </button>
        </form>
        {!data ? (
          <p role="alert" className="rounded-xl border border-destructive/40 p-6 text-destructive">
            {copy.error}
          </p>
        ) : data.items.length === 0 ? (
          <p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
            {copy.empty}
          </p>
        ) : (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {data.items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <nav
              aria-label={copy.paginationLabel}
              className="flex items-center justify-between gap-4"
            >
              {page > 1 ? (
                <Link
                  className="rounded-md border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  href={href(page - 1)}
                >
                  {copy.previous}
                </Link>
              ) : (
                <span />
              )}
              <p aria-live="polite" className="text-sm text-muted-foreground">
                {copy.page} {page} {copy.of} {pageCount}
              </p>
              {page < pageCount ? (
                <Link
                  className="rounded-md border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  href={href(page + 1)}
                >
                  {copy.next}
                </Link>
              ) : (
                <span />
              )}
            </nav>
          </>
        )}
      </Container>
    </main>
  );
}
