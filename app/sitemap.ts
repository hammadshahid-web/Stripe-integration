import type { MetadataRoute } from "next";
import { env } from "@/lib/env";
import { legalPages } from "@/content/legal";
import { getCatalogServer } from "@/services/catalog.service";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = [
    {
      url: new URL("/", env.NEXT_PUBLIC_SITE_URL).toString(),
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      url: new URL("/products", env.NEXT_PUBLIC_SITE_URL).toString(),
      changeFrequency: "hourly" as const,
      priority: 0.9,
    },
    ...Object.keys(legalPages).map((path) => ({
      url: new URL(`/${path}`, env.NEXT_PUBLIC_SITE_URL).toString(),
      changeFrequency: "monthly" as const,
      priority: 0.3,
    })),
  ];
  const first = await getCatalogServer(new URLSearchParams({ page: "1", sort: "newest" }));
  if (!first) return base;
  const pages = await Promise.all(
    Array.from({ length: Math.max(0, Math.ceil(first.total / first.pageSize) - 1) }, (_, index) =>
      getCatalogServer(new URLSearchParams({ page: String(index + 2), sort: "newest" })),
    ),
  );
  const products = [
    first,
    ...pages.filter((page): page is NonNullable<typeof page> => page !== null),
  ].flatMap((page) =>
    page.items.map((product) => ({
      url: new URL(
        `/products/${encodeURIComponent(product.slug)}`,
        env.NEXT_PUBLIC_SITE_URL,
      ).toString(),
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  );
  return [...base, ...products];
}
