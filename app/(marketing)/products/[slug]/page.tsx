import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyButton } from "@/components/shared/buy-button";
import { Container } from "@/components/shared/container";
import { H1, H2 } from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { storefrontCopy } from "@/content/storefront";
import { formatCents } from "@/lib/money";
import { env } from "@/lib/env";
import { getCatalogProductServer } from "@/services/catalog.service";
import { ReportProductButton } from "@/components/storefront/report-product-button";

type ProductParams = Promise<{ slug: string }>;
async function productFor(slug: string) {
  const product = await getCatalogProductServer(slug);
  if (product && "notFound" in product) notFound();
  return product;
}
export async function generateMetadata({ params }: { params: ProductParams }): Promise<Metadata> {
  const { slug } = await params;
  const product = await productFor(slug);
  if (!product) return { title: storefrontCopy.product.error };
  return {
    title: product.title,
    description: product.description.slice(0, 160),
    openGraph: {
      title: product.title,
      description: product.description.slice(0, 160),
      images: product.coverUrl ? [product.coverUrl] : [],
    },
  };
}
export default function ProductPage({ params }: { params: ProductParams }) {
  return (
    <Suspense fallback={<ProductLoading />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: { params: ProductParams }) {
  const { slug } = await params;
  const product = await productFor(slug);
  if (!product)
    return (
      <main className="py-16">
        <Container>
          <p role="alert">{storefrontCopy.product.error}</p>
        </Container>
      </main>
    );
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.coverUrl ?? undefined,
    offers: {
      "@type": "Offer",
      price: (product.priceInCents / 100).toFixed(2),
      priceCurrency: product.currency.toUpperCase(),
      availability: "https://schema.org/InStock",
      url: new URL(
        `/products/${encodeURIComponent(product.slug)}`,
        env.NEXT_PUBLIC_SITE_URL,
      ).toString(),
    },
  };
  return (
    <main id="main-content" className="py-10 sm:py-16">
      <Container className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <article className="space-y-7">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border bg-muted">
            {product.coverUrl ? (
              <Image
                src={product.coverUrl}
                alt={`${product.title} cover`}
                fill
                unoptimized
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            ) : (
              <div
                className="grid h-full place-items-center text-5xl font-semibold text-muted-foreground"
                aria-label={storefrontCopy.product.noCover}
              >
                {product.title.slice(0, 1)}
              </div>
            )}
          </div>
          <header className="space-y-3">
            <H1>{product.title}</H1>
            <p className="text-sm text-muted-foreground">
              {storefrontCopy.product.seller}: {product.seller.displayName}
            </p>
          </header>
          <section aria-labelledby="product-description-title">
            <H2 id="product-description-title" className="text-2xl">
              {storefrontCopy.product.descriptionHeading}
            </H2>
            <p className="mt-3 whitespace-pre-wrap leading-7 text-muted-foreground">
              {product.description}
            </p>
          </section>
          <section className="rounded-xl border p-5" aria-labelledby="included-title">
            <H2 id="included-title" className="text-xl">
              {storefrontCopy.product.includedTitle}
            </H2>
            <ul className="mt-3 list-inside list-disc space-y-2 text-muted-foreground">
              {storefrontCopy.product.included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Button
              className="mt-4 px-0"
              variant="link"
              nativeButton={false}
              render={<Link href="/refund-policy" />}
            >
              {storefrontCopy.product.refundLink}
            </Button>
          </section>
        </article>
        <aside className="h-fit rounded-2xl border bg-card p-6 lg:sticky lg:top-24">
          <p className="text-3xl font-semibold">
            {formatCents(product.priceInCents, product.currency.toUpperCase())}
          </p>
          <BuyButton className="mt-5" productId={product.id} label={storefrontCopy.product.buy} />
          <ReportProductButton productId={product.id} />
          <p className="mt-4 text-sm text-muted-foreground">{storefrontCopy.product.included[0]}</p>
        </aside>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </Container>
    </main>
  );
}

function ProductLoading() {
  return (
    <main id="main-content" className="py-10 sm:py-16">
      <Container className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div role="status" aria-busy="true" className="space-y-7">
          <span className="sr-only">{storefrontCopy.product.loading}</span>
          <div className="aspect-[16/9] animate-pulse rounded-2xl border bg-muted" />
          <div className="h-10 w-3/4 animate-pulse rounded bg-muted" />
          <div className="h-32 animate-pulse rounded-xl bg-muted" />
        </div>
        <div aria-hidden="true" className="h-52 animate-pulse rounded-2xl border bg-muted" />
      </Container>
    </main>
  );
}
