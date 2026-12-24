"use client";

import { useAuth } from "@clerk/nextjs";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import {
  clearOrderReview,
  getAdminOrders,
  getPurchases,
  getSellerSales,
  getSellerStats,
  refundAdminOrder,
  resendDownload,
  resendOrderDownload,
} from "@/services/orders.service";

export const orderKeys = {
  all: ["orders"] as const,
  purchases: (page = 1) => [...orderKeys.all, "mine", page] as const,
  sellerSales: (page = 1) => [...orderKeys.all, "seller", "sales", page] as const,
  sellerStats: () => [...orderKeys.all, "seller", "stats"] as const,
  admin: (filters: Record<string, string | number | boolean | undefined>) =>
    [...orderKeys.all, "admin", filters] as const,
};

export function usePurchases(page = 1) {
  const { getToken, isSignedIn } = useAuth();
  return useQuery({
    queryKey: orderKeys.purchases(page),
    queryFn: async () => getPurchases(await getToken(), page),
    enabled: Boolean(isSignedIn),
  });
}
export function useSellerSales(page = 1) {
  const { getToken } = useAuth();
  return useQuery({
    queryKey: orderKeys.sellerSales(page),
    queryFn: async () => getSellerSales(await getToken(), page),
  });
}
export function useSellerStats() {
  const { getToken } = useAuth();
  return useQuery({
    queryKey: orderKeys.sellerStats(),
    queryFn: async () => getSellerStats(await getToken()),
  });
}
export function useAdminOrders(filters: Record<string, string | number | boolean | undefined>) {
  const { getToken } = useAuth();
  return useQuery({
    queryKey: orderKeys.admin(filters),
    queryFn: async () => getAdminOrders(await getToken(), filters),
  });
}
export function useResendDownload() {
  return useMutation({ mutationFn: resendDownload });
}
export function useResendOrderDownload() {
  const { getToken } = useAuth();
  return useMutation({
    mutationFn: async (id: string) => resendOrderDownload(await getToken(), id),
  });
}
export function useAdminOrderActions() {
  const { getToken } = useAuth();
  const queryClient = useQueryClient();
  const [pendingOrderId, setPendingOrderId] = useState<string | null>(null);
  const refund = useMutation({
    mutationFn: async (input: { id: string; amountInCents?: number; reason: string }) => {
      setPendingOrderId(input.id);
      return refundAdminOrder(await getToken(), input.id, {
        amountInCents: input.amountInCents,
        reason: input.reason,
      });
    },
    onSuccess: async () => {
      toast.success("Refund request sent to Stripe; the order updates when its webhook arrives.");
      await queryClient.invalidateQueries({ queryKey: orderKeys.all });
    },
    onError: () => toast.error("Refund could not be submitted."),
    onSettled: () => setPendingOrderId(null),
  });
  const clear = useMutation({
    mutationFn: async (input: { id: string; note: string }) =>
      clearOrderReview(await getToken(), input.id, input.note),
    onSuccess: async () => {
      toast.success("Review flag cleared.");
      await queryClient.invalidateQueries({ queryKey: orderKeys.all });
    },
    onError: () => toast.error("Review flag could not be cleared."),
  });
  return { refund, clear, pendingOrderId };
}
