"use client";

import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { ProductForm, type ProductFormValues } from "@/components/products/product-form";
import { createProduct } from "@/services/products.service";
import { productCopy } from "@/content/products";

export default function NewProductPage() {
  const { getToken } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(values: ProductFormValues) {
    setBusy(true);
    setError("");
    try {
      const product = await createProduct(values, await getToken());
      router.push(`/dashboard/products/${product.id}`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : productCopy.error);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl space-y-6 px-6 py-12">
      <h1 className="text-3xl font-semibold">{productCopy.newTitle}</h1>
      <ProductForm busy={busy} error={error} onSubmit={(values) => void submit(values)} />
    </main>
  );
}
