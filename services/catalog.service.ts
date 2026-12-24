import { env } from "@/lib/env";

export interface CatalogProduct {
  id: string;
  slug: string;
  title: string;
  description: string;
  priceInCents: number;
  currency: string;
  coverUrl: string | null;
  seller: { displayName: string };
}
export interface CatalogPage {
  items: CatalogProduct[];
  total: number;
  page: number;
  pageSize: number;
}

export async function getCatalogServer(params = new URLSearchParams()) {
  try {
    const response = await fetch(
      `${env.NEXT_PUBLIC_API_URL.replace(/\/$/, "")}/catalog/products?${params}`,
      {
        next: { revalidate: 60 },
      },
    );
    if (!response.ok) return null;
    return (await response.json()) as CatalogPage;
  } catch {
    return null;
  }
}

export async function getCatalogProductServer(slug: string) {
  try {
    const response = await fetch(
      `${env.NEXT_PUBLIC_API_URL.replace(/\/$/, "")}/catalog/products/${encodeURIComponent(slug)}`,
      { next: { revalidate: 60 } },
    );
    if (response.status === 404) return { notFound: true as const };
    if (!response.ok) return null;
    return (await response.json()) as CatalogProduct;
  } catch {
    return null;
  }
}
