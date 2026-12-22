"use client";

import { useState, type FormEvent } from "react";
import { dollarsToCents } from "@/lib/money";
import { productCopy } from "@/content/products";

export type ProductFormValues = { title: string; description: string; priceInCents: number };

export function ProductForm({
  initialValues,
  busy,
  error,
  onSubmit,
}: {
  initialValues?: { title: string; description: string; priceInCents: number };
  busy: boolean;
  error?: string;
  onSubmit: (values: ProductFormValues) => void;
}) {
  const [validationError, setValidationError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      setValidationError("");
      onSubmit({
        title: String(form.get("title") ?? ""),
        description: String(form.get("description") ?? ""),
        priceInCents: dollarsToCents(String(form.get("price") ?? "")),
      });
    } catch (cause) {
      setValidationError(cause instanceof Error ? cause.message : productCopy.form.invalidPrice);
    }
  }

  return (
    <form className="space-y-4" onSubmit={submit}>
      <label className="block">
        {productCopy.name}
        <input
          required
          minLength={3}
          maxLength={80}
          name="title"
          defaultValue={initialValues?.title}
          className="mt-1 block w-full rounded-md border bg-background p-2"
        />
      </label>
      <label className="block">
        {productCopy.descriptionLabel}
        <textarea
          required
          minLength={20}
          maxLength={5000}
          name="description"
          defaultValue={initialValues?.description}
          className="mt-1 block min-h-40 w-full rounded-md border bg-background p-2"
        />
      </label>
      <label className="block">
        {productCopy.price}
        <input
          required
          type="number"
          min="1"
          max="1000"
          step="0.01"
          name="price"
          defaultValue={
            initialValues && Number.isSafeInteger(initialValues.priceInCents)
              ? (initialValues.priceInCents / 100).toFixed(2)
              : undefined
          }
          className="mt-1 block w-full rounded-md border bg-background p-2"
        />
      </label>
      {validationError || error ? (
        <p role="alert" className="text-destructive">
          {validationError || error}
        </p>
      ) : null}
      <button disabled={busy} className="rounded-md bg-primary px-4 py-2 text-primary-foreground">
        {busy ? productCopy.saving : initialValues ? productCopy.saveChanges : productCopy.save}
      </button>
    </form>
  );
}
