import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCents } from "@/lib/money";
import type { CatalogProduct } from "@/services/catalog.service";
import { storefrontCopy } from "@/content/storefront";

export function ProductCard({ product }: { product: CatalogProduct }) {
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <Link
        href={`/products/${encodeURIComponent(product.slug)}`}
        aria-label={`${storefrontCopy.featured.viewProduct}: ${product.title}`}
      >
        <div className="relative aspect-[16/10] bg-muted">
          {product.coverUrl ? (
            <Image
              src={product.coverUrl}
              alt=""
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          ) : (
            <div className="grid h-full place-items-center text-sm text-muted-foreground">
              {product.title.slice(0, 1)}
            </div>
          )}
        </div>
        <CardHeader className="gap-1">
          <CardTitle className="line-clamp-1 text-lg">{product.title}</CardTitle>
          <CardDescription className="line-clamp-2">{product.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">{product.seller.displayName}</span>
          <span className="font-semibold">
            {formatCents(product.priceInCents, product.currency.toUpperCase())}
          </span>
        </CardContent>
      </Link>
    </Card>
  );
}
