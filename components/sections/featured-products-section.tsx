import Link from "next/link";
import { Container } from "@/components/shared/container";
import { H2, P, Eyebrow } from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/products/product-card";
import { storefrontCopy } from "@/content/storefront";
import type { CatalogProduct } from "@/services/catalog.service";

export function FeaturedProductsSection({
  products,
  failed,
}: {
  products: CatalogProduct[];
  failed: boolean;
}) {
  const copy = storefrontCopy.featured;
  return (
    <section
      id="featured-products"
      className="border-y border-border/60 bg-card/30 py-16 sm:py-20"
      aria-labelledby="featured-products-title"
    >
      <Container>
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <Eyebrow>{copy.eyebrow}</Eyebrow>
            <H2 id="featured-products-title" className="mt-3">
              {copy.title}
            </H2>
            <P className="mt-3 text-muted-foreground">{copy.description}</P>
          </div>
          <Button variant="outline" nativeButton={false} render={<Link href="/products" />}>
            {copy.browse}
          </Button>
        </div>
        {products.length ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
            {failed ? copy.unavailable : copy.empty}
          </p>
        )}
      </Container>
    </section>
  );
}
