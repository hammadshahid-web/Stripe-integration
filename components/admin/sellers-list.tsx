"use client";

import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";

type Seller = {
  id: string;
  displayName: string;
  isSuspended: boolean;
  suspensionReason: string | null;
  user: { email: string };
  _count: { products: number; orders: number };
};
export function SellersList() {
  const { getToken } = useAuth();
  const [error, setError] = useState("");
  const sellers = useQuery({
    queryKey: ["admin-sellers"],
    queryFn: async () =>
      apiClient<{ items: Seller[] }>("admin/sellers", { token: await getToken() }),
  });
  async function toggle(seller: Seller) {
    const reason = window.prompt(
      seller.isSuspended
        ? "Reason for unsuspending (10+ characters):"
        : "Reason for suspension (10+ characters):",
    );
    if (!reason || reason.trim().length < 10) return;
    try {
      await apiClient(
        `admin/sellers/${encodeURIComponent(seller.id)}/${seller.isSuspended ? "unsuspend" : "suspend"}`,
        { method: "POST", token: await getToken(), body: JSON.stringify({ reason }) },
      );
      await sellers.refetch();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not update seller.");
    }
  }
  const items = sellers.data?.items ?? [];
  return (
    <section className="space-y-4">
      {error ? <p role="alert">{error}</p> : null}
      {sellers.isLoading ? <p>Loading seller accounts…</p> : null}
      {sellers.isError ? <p role="alert">{sellers.error.message}</p> : null}
      {items.map((seller) => (
        <article
          key={seller.id}
          className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-5"
        >
          <div>
            <h2 className="font-semibold">{seller.displayName}</h2>
            <p className="text-sm text-muted-foreground">
              {seller.user.email} · {seller._count.products} products · {seller._count.orders}{" "}
              orders
            </p>
            <p className="mt-1 text-sm">
              {seller.isSuspended ? `Suspended: ${seller.suspensionReason}` : "Active"}
            </p>
          </div>
          <button onClick={() => void toggle(seller)} className="rounded border px-3 py-2">
            {seller.isSuspended ? "Unsuspend" : "Suspend"}
          </button>
        </article>
      ))}
    </section>
  );
}
