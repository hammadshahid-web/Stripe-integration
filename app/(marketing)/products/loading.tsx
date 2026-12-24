import { Container } from "@/components/shared/container";
import { storefrontCopy } from "@/content/storefront";
export default function Loading() {
  return (
    <main className="py-12">
      <Container aria-busy="true" className="space-y-6">
        <p className="sr-only">{storefrontCopy.catalog.loading}</p>
        <div className="h-12 w-56 animate-pulse rounded bg-muted" />
        <div className="h-12 animate-pulse rounded bg-muted" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="aspect-[16/12] animate-pulse rounded-xl bg-muted" />
          ))}
        </div>
      </Container>
    </main>
  );
}
