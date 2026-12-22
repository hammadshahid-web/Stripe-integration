import { apiClient } from "@/lib/api-client";
export type ProductStatus = "DRAFT" | "PENDING_REVIEW" | "PUBLISHED" | "REJECTED" | "ARCHIVED";
export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  priceInCents: number;
  currency: string;
  status: ProductStatus;
  hasFile?: boolean;
  hasCoverImage?: boolean;
  rejectionReason?: string | null;
  updatedAt: string;
}
export function getMyProducts(token: string | null, page = 1, status?: string) {
  const params = new URLSearchParams({ page: String(page) });
  if (status) params.set("status", status);
  return apiClient<{ items: Product[]; total: number; page: number; pageSize: number }>(
    `/products/mine?${params.toString()}`,
    { token },
  );
}
export function createProduct(
  input: Pick<Product, "title" | "description" | "priceInCents">,
  token: string | null,
) {
  return apiClient<Product>("/products", { method: "POST", token, body: JSON.stringify(input) });
}
export function getProduct(id: string, token: string | null) {
  return apiClient<Product>(`/products/${id}`, { token });
}
export function getUploadUrl(
  id: string,
  body: { kind: "file" | "cover"; fileName: string; contentType: string; size: number },
  token: string | null,
) {
  return apiClient<{ url: string; fields: Record<string, string>; key: string }>(
    `/products/${id}/upload-url`,
    { method: "POST", token, body: JSON.stringify(body) },
  );
}
export function completeUpload(
  id: string,
  body: { kind: "file" | "cover"; key: string },
  token: string | null,
) {
  return apiClient<Product>(`/products/${id}/upload-complete`, {
    method: "POST",
    token,
    body: JSON.stringify(body),
  });
}
export function updateProduct(
  id: string,
  body: Partial<Pick<Product, "title" | "description" | "priceInCents">>,
  token: string | null,
) {
  return apiClient<Product>(`/products/${id}`, {
    method: "PATCH",
    token,
    body: JSON.stringify(body),
  });
}
export function productAction(
  id: string,
  action: "submit" | "withdraw" | "delete",
  token: string | null,
) {
  return apiClient<unknown>(`/products/${id}${action === "delete" ? "" : "/" + action}`, {
    method: action === "delete" ? "DELETE" : "POST",
    token,
  });
}
export function deleteProduct(id: string, token: string | null) {
  return productAction(id, "delete", token);
}
