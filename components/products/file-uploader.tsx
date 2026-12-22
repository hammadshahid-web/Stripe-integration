"use client";

import { useRef, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { useQueryClient } from "@tanstack/react-query";
import { completeUpload, getUploadUrl } from "@/services/products.service";
import { productKeys } from "@/hooks/use-products";
import { productCopy } from "@/content/products";
import type { Product } from "@/services/products.service";

const FILE_TYPES = [
  "application/zip",
  "application/x-zip-compressed",
  "application/pdf",
  "application/gzip",
];
const COVER_TYPES = ["image/png", "image/jpeg", "image/webp"];

export function FileUploader({
  productId,
  kind,
  onComplete,
}: {
  productId: string;
  kind: "file" | "cover";
  onComplete?: (product: Product) => void;
}) {
  const { getToken } = useAuth();
  const queryClient = useQueryClient();
  const xhrRef = useRef<XMLHttpRequest | null>(null);
  const [status, setStatus] = useState("");
  const [progress, setProgress] = useState(0);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [lastFile, setLastFile] = useState<File | null>(null);
  const [failed, setFailed] = useState(false);

  async function upload(file: File) {
    setLastFile(file);
    setBusy(true);
    setFailed(false);
    setProgress(0);
    setStatus(productCopy.upload.preparing);
    try {
      const allowed = kind === "file" ? FILE_TYPES : COVER_TYPES;
      const maxBytes = (kind === "file" ? 100 : 2) * 1024 * 1024;
      if (file.size > maxBytes || !allowed.includes(file.type))
        throw new Error(productCopy.upload.invalid);
      const token = await getToken();
      const signed = await getUploadUrl(
        productId,
        { kind, fileName: file.name, contentType: file.type, size: file.size },
        token,
      );
      setStatus(productCopy.upload.uploading);
      await new Promise<void>((resolve, reject) => {
        const data = new FormData();
        Object.entries(signed.fields).forEach(([name, value]) => data.append(name, value));
        data.append("file", file);
        const xhr = new XMLHttpRequest();
        xhrRef.current = xhr;
        xhr.open("POST", signed.url);
        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) setProgress(Math.round((event.loaded / event.total) * 100));
        };
        xhr.onload = () =>
          xhr.status >= 200 && xhr.status < 300
            ? resolve()
            : reject(new Error(productCopy.upload.failed));
        xhr.onerror = () => reject(new Error(productCopy.upload.failed));
        xhr.onabort = () => reject(new Error(productCopy.upload.cancelled));
        xhr.send(data);
      });
      xhrRef.current = null;
      setStatus(productCopy.upload.verifying);
      const updated = await completeUpload(productId, { kind, key: signed.key }, token);
      onComplete?.(updated);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: productKeys.detail(productId) }),
        queryClient.invalidateQueries({ queryKey: productKeys.mine() }),
      ]);
      setStatus(productCopy.upload.success);
    } catch (cause) {
      setStatus(cause instanceof Error ? cause.message : productCopy.upload.failed);
      setFailed(true);
    } finally {
      xhrRef.current = null;
      setBusy(false);
    }
  }

  function acceptFile(file?: File) {
    if (file) void upload(file);
  }
  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if ((event.key === "Enter" || event.key === " ") && event.target === event.currentTarget) {
      event.preventDefault();
      event.currentTarget.querySelector("input")?.click();
    }
  }

  return (
    <section
      className="space-y-2"
      aria-label={kind === "file" ? productCopy.upload.file : productCopy.upload.cover}
    >
      <div
        role="button"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onDragEnter={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          if (!busy) acceptFile(event.dataTransfer.files[0]);
        }}
        className={`rounded-lg border border-dashed p-4 outline-none focus-visible:ring-2 focus-visible:ring-ring ${dragging ? "border-primary bg-primary/5" : ""}`}
      >
        <p className="mb-2 text-sm">
          {dragging ? productCopy.upload.drag : productCopy.upload.drop}
        </p>
        <label className="inline-flex cursor-pointer items-center rounded-md border px-3 py-2 text-sm">
          {productCopy.upload.choose}
          <input
            aria-label={kind === "file" ? productCopy.upload.file : productCopy.upload.cover}
            disabled={busy}
            type="file"
            accept={
              kind === "file"
                ? ".zip,.pdf,.gz,application/zip,application/pdf,application/gzip"
                : "image/png,image/jpeg,image/webp"
            }
            onChange={(event) => {
              acceptFile(event.target.files?.[0]);
              event.currentTarget.value = "";
            }}
            className="sr-only"
          />
        </label>
      </div>
      {busy ? (
        <div className="flex items-center gap-3">
          <progress
            aria-label={productCopy.upload.progress}
            max={100}
            value={progress}
            className="w-full"
          />
          {status === productCopy.upload.uploading ? (
            <button
              type="button"
              className="rounded border px-2 py-1 text-sm"
              onClick={() => xhrRef.current?.abort()}
            >
              {productCopy.upload.cancel}
            </button>
          ) : null}
        </div>
      ) : null}
      {failed && lastFile ? (
        <button
          type="button"
          className="rounded border px-3 py-1 text-sm"
          onClick={() => void upload(lastFile)}
        >
          {productCopy.upload.retry}
        </button>
      ) : null}
      <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
        {status}
      </p>
    </section>
  );
}
