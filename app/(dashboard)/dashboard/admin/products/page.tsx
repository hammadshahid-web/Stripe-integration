"use client";

import { useEffect, useRef, useState } from "react";
import { useAdminProducts, useReviewProduct } from "@/hooks/use-products";
import { productCopy } from "@/content/products";
import { ProductStatusBadge } from "@/components/products/product-status-badge";
import { PriceDisplay } from "@/components/products/price-display";
import { Button } from "@/components/ui/button";
import type { AdminProduct } from "@/services/admin-products.service";

export default function AdminProductsPage() {
  const [error, setError] = useState("");
  const [rejecting, setRejecting] = useState<AdminProduct | null>(null);
  const [details, setDetails] = useState<AdminProduct | null>(null);
  const [reason, setReason] = useState("");
  const [status, setStatus] = useState("PENDING_REVIEW");
  const queue = useAdminProducts(status);
  const review = useReviewProduct();
  const items = queue.data ?? [];

  async function act(id: string, action: "approve" | "reject" | "unpublish", text?: string) {
    try {
      await review.mutateAsync({ id, action, ...(text ? { reason: text } : {}) });
      setRejecting(null);
      setReason("");
      await queue.refetch();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : productCopy.error);
    }
  }

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-6 py-12">
      <h1 className="text-3xl font-semibold">{productCopy.admin.title}</h1>
      <nav aria-label={productCopy.filters.label} className="flex gap-2">
        <Button
          variant={status === "PENDING_REVIEW" ? "default" : "outline"}
          aria-pressed={status === "PENDING_REVIEW"}
          onClick={() => setStatus("PENDING_REVIEW")}
        >
          {productCopy.statuses.PENDING_REVIEW}
        </Button>
        <Button
          variant={status === "PUBLISHED" ? "default" : "outline"}
          aria-pressed={status === "PUBLISHED"}
          onClick={() => setStatus("PUBLISHED")}
        >
          {productCopy.statuses.PUBLISHED}
        </Button>
      </nav>
      {error || queue.isError ? (
        <p role="alert" className="text-destructive">
          {error || productCopy.error}
        </p>
      ) : null}
      {queue.isLoading ? (
        <div className="h-48 animate-pulse rounded-lg border bg-muted/50" aria-busy="true" />
      ) : null}
      {!queue.isLoading && items.length === 0 ? <p>{productCopy.admin.noPending}</p> : null}
      <div className="grid gap-4">
        {items.map((product) => (
          <article className="space-y-3 rounded-lg border p-4" key={product.id}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-medium">{product.title}</h2>
              <ProductStatusBadge status={product.status} />
            </div>
            <p>
              {product.seller.displayName} ·{" "}
              <PriceDisplay cents={product.priceInCents} currency={product.currency} /> ·{" "}
              {productCopy.admin.submitted}: {new Date(product.updatedAt).toLocaleDateString()}
            </p>
            <p className="whitespace-pre-wrap">{product.description}</p>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => setDetails(product)}>
                {productCopy.admin.details}
              </Button>
              {product.status === "PENDING_REVIEW" ? (
                <Button disabled={review.isPending} onClick={() => void act(product.id, "approve")}>
                  {productCopy.admin.approve}
                </Button>
              ) : null}
              <Button
                variant="outline"
                onClick={() => {
                  setRejecting(product);
                  setReason("");
                }}
              >
                {product.status === "PUBLISHED"
                  ? productCopy.admin.unpublish
                  : productCopy.admin.reject}
              </Button>
            </div>
          </article>
        ))}
      </div>
      {details ? <ProductDetailsDialog product={details} onClose={() => setDetails(null)} /> : null}
      {rejecting ? (
        <ProductReviewReasonDialog
          product={rejecting}
          reason={reason}
          busy={review.isPending}
          onReasonChange={setReason}
          onCancel={() => setRejecting(null)}
          onSubmit={() =>
            void act(
              rejecting.id,
              rejecting.status === "PUBLISHED" ? "unpublish" : "reject",
              reason.trim(),
            )
          }
        />
      ) : null}
    </main>
  );
}

function ProductReviewReasonDialog({
  product,
  reason,
  busy,
  onReasonChange,
  onCancel,
  onSubmit,
}: {
  product: AdminProduct;
  reason: string;
  busy: boolean;
  onReasonChange: (reason: string) => void;
  onCancel: () => void;
  onSubmit: () => void;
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
      aria-labelledby="review-dialog-title"
      onCancel={onCancel}
      className="w-[min(32rem,calc(100%-2rem))] rounded-xl border bg-background p-6 text-foreground shadow-xl backdrop:bg-black/60"
    >
      <h2 id="review-dialog-title" className="text-xl font-semibold">
        {product.status === "PUBLISHED" ? productCopy.admin.unpublish : productCopy.admin.reject}
      </h2>
      <label className="mt-4 block">
        {productCopy.admin.reason}
        <textarea
          autoFocus
          minLength={10}
          maxLength={500}
          value={reason}
          onChange={(event) => onReasonChange(event.target.value)}
          className="mt-2 min-h-28 w-full rounded-md border bg-background p-2"
          aria-describedby="reason-help"
        />
      </label>
      <p id="reason-help" className="text-sm text-muted-foreground">
        {productCopy.admin.invalidReason}
      </p>
      <div className="mt-4 flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel}>
          {productCopy.admin.cancel}
        </Button>
        <Button
          variant="destructive"
          disabled={reason.trim().length < 10 || busy}
          onClick={onSubmit}
        >
          {productCopy.admin.submitReason}
        </Button>
      </div>
    </dialog>
  );
}

function ProductDetailsDialog({
  product,
  onClose,
}: {
  product: AdminProduct;
  onClose: () => void;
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
      aria-labelledby="product-details-title"
      onCancel={onClose}
      className="w-[min(42rem,calc(100%-2rem))] rounded-xl border bg-background p-6 text-foreground shadow-xl backdrop:bg-black/60"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="product-details-title" className="text-2xl font-semibold">
          {product.title}
        </h2>
        <ProductStatusBadge status={product.status} />
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <dt className="text-sm text-muted-foreground">{productCopy.admin.seller}</dt>
          <dd>{product.seller.displayName}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">{productCopy.price}</dt>
          <dd>
            <PriceDisplay cents={product.priceInCents} currency={product.currency} />
          </dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">{productCopy.admin.submitted}</dt>
          <dd>{new Date(product.updatedAt).toLocaleString()}</dd>
        </div>
      </dl>
      <p className="mt-5 whitespace-pre-wrap">{product.description}</p>
      <div className="mt-6 flex justify-end">
        <Button variant="outline" onClick={onClose}>
          {productCopy.admin.cancel}
        </Button>
      </div>
    </dialog>
  );
}
