import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { H1, P } from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { storefrontCopy } from "@/content/storefront";

export const metadata: Metadata = {
  title: storefrontCopy.cancel.title,
  description: storefrontCopy.cancel.description,
  robots: { index: false, follow: false },
};
type Params = Promise<{ product?: string }>;
export default async function CancelPage({ searchParams }: { searchParams: Params }) {
  const { product } = await searchParams;
  return (
    <main className="flex min-h-[70vh] items-center py-16">
      <Container className="max-w-xl text-center">
        <H1 className="text-3xl">{storefrontCopy.cancel.title}</H1>
        <P className="mt-4 text-muted-foreground">{storefrontCopy.cancel.description}</P>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {product ? (
            <Button
              nativeButton={false}
              render={<Link href={`/products/${encodeURIComponent(product)}`} />}
            >
              {storefrontCopy.cancel.product}
            </Button>
          ) : null}
          <Button variant="outline" nativeButton={false} render={<Link href="/products" />}>
            {storefrontCopy.cancel.catalog}
          </Button>
        </div>
      </Container>
    </main>
  );
}
