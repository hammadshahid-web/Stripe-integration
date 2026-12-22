"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { Check, Circle } from "lucide-react";
import { FileUploader } from "@/components/products/file-uploader";
import { PriceDisplay } from "@/components/products/price-display";
import { ProductForm, type ProductFormValues } from "@/components/products/product-form";
import { ProductStatusBadge } from "@/components/products/product-status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ROUTES } from "@/config/routes";
import { productCopy } from "@/content/products";
import { ApiError } from "@/lib/api-client";
import {
  getProduct,
  productAction,
  updateProduct,
  type Product,
} from "@/services/products.service";
import { useSeller } from "@/hooks/use-seller";

export default function ProductEditPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { getToken } = useAuth();
  const seller = useSeller();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    let active = true;
    void getToken()
      .then((token) => getProduct(id, token))
      .then((value) => {
        if (active) setProduct(value);
      })
      .catch(() => {
        if (active) setError(productCopy.error);
      });
    return () => {
      active = false;
    };
  }, [getToken, id]);

  async function save(values: ProductFormValues) {
    setSaving(true);
    setError("");
    try {
      const updated = await updateProduct(id, values, await getToken());
      setProduct(updated);
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : productCopy.error);
    } finally {
      setSaving(false);
    }
  }

  async function action(kind: "submit" | "withdraw" | "delete") {
    setError("");
    try {
      await productAction(id, kind, await getToken());
      if (kind === "delete") router.push(ROUTES.products);
      else setProduct(await getProduct(id, await getToken()));
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : productCopy.error);
    }
  }

  if (error && !product)
    return (
      <p role="alert" className="p-8">
        {error}
      </p>
    );
  if (!product) return <p className="p-8">{productCopy.loading}</p>;

  const editable = product.status === "DRAFT" || product.status === "REJECTED";
  const detailsReady =
    product.title.trim().length >= 3 &&
    product.description.trim().length >= 20 &&
    Number.isSafeInteger(product.priceInCents) &&
    product.priceInCents >= 100;
  const fileReady = product.hasFile === true;
  const stripeReady = seller.data?.chargesEnabled === true;
  const readiness = [
    {
      label: detailsReady ? productCopy.detail.detailsReady : productCopy.detail.detailsMissing,
      ready: detailsReady,
    },
    {
      label: fileReady ? productCopy.detail.fileReady : productCopy.detail.fileMissing,
      ready: fileReady,
    },
    {
      label: stripeReady ? productCopy.detail.stripeReady : productCopy.detail.stripeMissing,
      ready: stripeReady,
    },
  ];

  return (
    <main className="mx-auto max-w-3xl space-y-6 px-6 py-12">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold">{product.title}</h1>
        <ProductStatusBadge status={product.status} />
      </header>
      {product.rejectionReason ? (
        <p className="rounded border border-destructive p-3" role="status">
          {product.rejectionReason}
        </p>
      ) : null}

      {editable ? (
        <ProductForm
          initialValues={product}
          busy={saving}
          error={error}
          onSubmit={(values) => void save(values)}
        />
      ) : (
        <p>
          {productCopy.detail.withdrawnNotice}{" "}
          <PriceDisplay cents={product.priceInCents} currency={product.currency || "USD"} />
        </p>
      )}

      <Card>
        <CardHeader>
          <CardTitle>{productCopy.detail.readiness}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {readiness.map((item) => (
            <div className="flex items-center gap-2 text-sm" key={item.label}>
              {item.ready ? (
                <Check className="size-4 text-emerald-500" aria-hidden="true" />
              ) : (
                <Circle className="size-4 text-muted-foreground" aria-hidden="true" />
              )}
              <span>{item.label}</span>
            </div>
          ))}
          {!stripeReady ? (
            <Link className="inline-block text-sm underline" href={ROUTES.sellerDashboard}>
              {productCopy.finishStripe}
            </Link>
          ) : null}
        </CardContent>
      </Card>

      {editable ? (
        <div className="space-y-4">
          <FileUploader productId={id} kind="file" onComplete={setProduct} />
          <FileUploader productId={id} kind="cover" onComplete={setProduct} />
          <Button
            onClick={() => void action("submit")}
            disabled={!detailsReady || !fileReady || !stripeReady}
          >
            {productCopy.submit}
          </Button>
        </div>
      ) : null}
      {product.status === "PENDING_REVIEW" || product.status === "PUBLISHED" ? (
        <Button variant="outline" onClick={() => void action("withdraw")}>
          {productCopy.admin.unpublish}
        </Button>
      ) : null}
      <Button variant="outline" onClick={() => setConfirmDelete(true)}>
        {productCopy.detail.delete}
      </Button>
      {error ? (
        <p className="text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      {confirmDelete ? (
        <ConfirmDeleteDialog
          onCancel={() => setConfirmDelete(false)}
          onConfirm={() => {
            setConfirmDelete(false);
            void action("delete");
          }}
        />
      ) : null}
    </main>
  );
}

function ConfirmDeleteDialog({
  onCancel,
  onConfirm,
}: {
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="delete-product-title"
      aria-describedby="delete-product-description"
      onCancel={onCancel}
      className="w-[min(28rem,calc(100%-2rem))] rounded-xl border bg-background p-6 text-foreground shadow-xl backdrop:bg-black/60"
    >
      <h2 id="delete-product-title" className="text-xl font-semibold">
        {productCopy.detail.confirmDeleteTitle}
      </h2>
      <p id="delete-product-description" className="mt-2 text-muted-foreground">
        {productCopy.detail.confirmDeleteDescription}
      </p>
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel}>
          {productCopy.detail.cancel}
        </Button>
        <Button variant="destructive" onClick={onConfirm}>
          {productCopy.detail.confirm}
        </Button>
      </div>
    </dialog>
  );
}
