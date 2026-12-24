import { apiClient } from "@/lib/api-client";

export type OrderStatus = "PAID" | "FAILED" | "REFUNDED" | "PARTIALLY_REFUNDED" | "DISPUTED";
export interface BuyerOrder {
  id: string;
  productTitle: string;
  priceInCents: number;
  currency: string;
  status: OrderStatus;
  createdAt: string;
  canDownload: boolean;
}
export interface SalesOrder extends Omit<BuyerOrder, "canDownload"> {
  platformFee: number;
  sellerAmount: number;
  customerEmail: string | null;
}
export interface SalesStats {
  gross: number;
  platformFees: number;
  net: number;
  refunded: number;
  orderCount: number;
  last30Days: { date: string; gross: number; platformFees: number; net: number }[];
}
export interface AdminOrder extends SalesOrder {
  refundedAmount: number;
  needsReview: boolean;
  reviewNote: string | null;
  disputeStatus: string | null;
  sellerId: string | null;
  sellerName: string | null;
}
export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
export interface CheckoutStatus {
  status: string | null;
  paymentStatus: string;
  planId: string | null;
  customerEmail: string | null;
  orderStatus?: OrderStatus | null;
  productTitle?: string | null;
  orderId?: string | null;
}

const paramsFor = (params: Record<string, string | number | boolean | undefined>) => {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params))
    if (value !== undefined && value !== "") search.set(key, String(value));
  return search.size ? `?${search}` : "";
};

export const getPurchases = (token: string | null, page = 1) =>
  apiClient<Page<BuyerOrder>>(`/orders/mine${paramsFor({ page })}`, { token });
export const getSellerSales = (token: string | null, page = 1) =>
  apiClient<Page<SalesOrder>>(`/sellers/me/orders${paramsFor({ page })}`, { token });
export const getSellerStats = (token: string | null) =>
  apiClient<SalesStats>("/sellers/me/stats", { token });
export const getAdminOrders = (
  token: string | null,
  filters: Record<string, string | number | boolean | undefined>,
) => apiClient<Page<AdminOrder>>(`/admin/orders${paramsFor(filters)}`, { token });
export const refundAdminOrder = (
  token: string | null,
  id: string,
  input: { amountInCents?: number; reason: string },
) =>
  apiClient<{
    refundId: string;
    status: string | null;
    amountInCents: number;
    orderStatus: string;
  }>(`/admin/orders/${encodeURIComponent(id)}/refund`, {
    method: "POST",
    token,
    body: JSON.stringify(input),
  });
export const clearOrderReview = (token: string | null, id: string, note: string) =>
  apiClient<{ cleared: boolean }>(`/admin/orders/${encodeURIComponent(id)}/clear-review`, {
    method: "POST",
    token,
    body: JSON.stringify({ note }),
  });
export const getCheckoutStatus = (sessionId: string) =>
  apiClient<CheckoutStatus>(`/stripe/session/${encodeURIComponent(sessionId)}`);
export const redeemDownload = (token: string) =>
  apiClient<{ url: string; fileName: string }>("/downloads/redeem", {
    method: "POST",
    body: JSON.stringify({ token }),
  });
export const resendDownload = (email: string) =>
  apiClient<{ message: string }>("/downloads/resend", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
export const resendOrderDownload = (token: string | null, orderId: string) =>
  apiClient<{ message: string }>(`/orders/${encodeURIComponent(orderId)}/resend`, {
    method: "POST",
    token,
  });
