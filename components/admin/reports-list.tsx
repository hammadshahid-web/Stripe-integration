"use client";

import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";

type Report = {
  id: string;
  status: "OPEN" | "REVIEWED" | "ACTIONED" | "DISMISSED";
  reason: string;
  details: string | null;
  contactEmail: string | null;
  createdAt: string;
  product: { id: string; slug: string; title: string; seller: { id: string; displayName: string } };
};
export function ReportsList() {
  const { getToken } = useAuth();
  const [error, setError] = useState("");
  const [status, setStatus] = useState("OPEN");
  const reports = useQuery({
    queryKey: ["admin-product-reports", status],
    queryFn: async () =>
      apiClient<{ items: Report[] }>(`admin/product-reports?status=${status}`, {
        token: await getToken(),
      }),
  });
  async function resolve(
    report: Report,
    nextStatus: "REVIEWED" | "ACTIONED" | "DISMISSED",
    unpublish = false,
  ) {
    const note = window.prompt("Resolution note (at least 5 characters):");
    if (!note || note.trim().length < 5) return;
    try {
      await apiClient(`admin/product-reports/${encodeURIComponent(report.id)}/resolve`, {
        method: "POST",
        token: await getToken(),
        body: JSON.stringify({ status: nextStatus, note, unpublish }),
      });
      await reports.refetch();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not resolve report.");
    }
  }
  const items = reports.data?.items ?? [];
  return (
    <section className="space-y-4">
      <label className="block text-sm">
        Report status
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="ml-3 rounded border bg-background px-3 py-2"
        >
          <option value="OPEN">Open</option>
          <option value="REVIEWED">Reviewed</option>
          <option value="ACTIONED">Actioned</option>
          <option value="DISMISSED">Dismissed</option>
        </select>
      </label>
      {error ? <p role="alert">{error}</p> : null}
      {reports.isLoading ? <p>Loading reports…</p> : null}
      {reports.isError ? <p role="alert">{reports.error.message}</p> : null}
      {items.length ? (
        items.map((report) => (
          <article key={report.id} className="rounded-xl border p-5">
            <h2 className="font-semibold">
              {report.product.title} · {report.reason}
            </h2>
            <p className="mt-2 text-sm">Seller: {report.product.seller.displayName}</p>
            {report.details ? <p className="mt-2 whitespace-pre-wrap">{report.details}</p> : null}
            {report.contactEmail ? (
              <p className="mt-2 text-sm">Reporter: {report.contactEmail}</p>
            ) : null}
            <div className="mt-4 flex gap-3">
              <button
                className="rounded border px-3 py-2"
                onClick={() => void resolve(report, "REVIEWED")}
                disabled={report.status === "ACTIONED" || report.status === "DISMISSED"}
              >
                Mark reviewed
              </button>
              <button
                className="rounded bg-destructive px-3 py-2 text-destructive-foreground"
                onClick={() => void resolve(report, "ACTIONED", true)}
                disabled={report.status === "ACTIONED" || report.status === "DISMISSED"}
              >
                Unpublish and action
              </button>
              <button
                className="rounded border px-3 py-2"
                onClick={() => void resolve(report, "DISMISSED")}
                disabled={report.status === "ACTIONED" || report.status === "DISMISSED"}
              >
                Dismiss
              </button>
            </div>
          </article>
        ))
      ) : !reports.isLoading && !reports.isError ? (
        <p>No open reports.</p>
      ) : null}
    </section>
  );
}
