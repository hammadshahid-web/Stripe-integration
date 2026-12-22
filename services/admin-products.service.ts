import { apiClient } from "@/lib/api-client";
import type { Product } from "./products.service";
export interface AdminProduct extends Product {
  seller: { displayName: string };
}
export function getReviewQueue(token: string | null, status = "PENDING_REVIEW") {
  return apiClient<AdminProduct[]>(`/admin/products?status=${encodeURIComponent(status)}`, {
    token,
  });
}
export function reviewProduct(
  id: string,
  action: "approve" | "reject" | "unpublish",
  token: string | null,
  reason?: string,
) {
  return apiClient<AdminProduct>(`/admin/products/${id}/${action}`, {
    method: "POST",
    token,
    ...(reason ? { body: JSON.stringify({ reason }) } : {}),
  });
}
