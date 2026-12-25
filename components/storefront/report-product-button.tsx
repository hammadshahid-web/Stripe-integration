"use client";

import { useState } from "react";
import { apiClient } from "@/lib/api-client";

export function ReportProductButton({ productId }: { productId: string }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function submit(form: FormData) {
    setBusy(true);
    setMessage("");
    try {
      await apiClient(`catalog/products/${encodeURIComponent(productId)}/report`, {
        method: "POST",
        body: JSON.stringify({
          reason: String(form.get("reason")),
          details: String(form.get("details") ?? "").slice(0, 1000),
          contactEmail: String(form.get("email") ?? "") || undefined,
        }),
      });
      setMessage("Thanks. Your report was sent to the marketplace team.");
      setOpen(false);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to send report.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="mt-4">
      <button type="button" className="text-sm underline" onClick={() => setOpen(true)}>
        Report this product
      </button>
      {message ? (
        <p role="status" className="mt-2 text-sm">
          {message}
        </p>
      ) : null}
      {open ? (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-title"
            className="w-full max-w-lg rounded-xl border bg-background p-6"
          >
            <h2 id="report-title" className="text-xl font-semibold">
              Report this product
            </h2>
            <form action={submit} className="mt-4 space-y-4">
              <label className="block">
                Reason
                <select
                  name="reason"
                  required
                  className="mt-1 w-full rounded border bg-background p-2"
                >
                  <option value="copyright">Copyright infringement</option>
                  <option value="malware">Malware or unsafe file</option>
                  <option value="scam">Scam or misleading listing</option>
                  <option value="prohibited">Prohibited content</option>
                  <option value="other">Other</option>
                </select>
              </label>
              <label className="block">
                Details
                <textarea
                  name="details"
                  maxLength={1000}
                  rows={4}
                  className="mt-1 w-full rounded border bg-background p-2"
                />
              </label>
              <label className="block">
                Contact email (optional)
                <input
                  name="email"
                  type="email"
                  maxLength={254}
                  className="mt-1 w-full rounded border bg-background p-2"
                />
              </label>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded border px-4 py-2"
                >
                  Cancel
                </button>
                <button
                  disabled={busy}
                  className="rounded bg-primary px-4 py-2 text-primary-foreground"
                >
                  {busy ? "Sending…" : "Submit report"}
                </button>
              </div>
            </form>
          </section>
        </div>
      ) : null}
    </div>
  );
}
