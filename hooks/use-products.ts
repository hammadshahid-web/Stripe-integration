"use client";
import { useAuth } from "@clerk/nextjs";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createProduct,
  deleteProduct,
  getMyProducts,
  getProduct,
  productAction,
  updateProduct,
  type Product,
} from "@/services/products.service";
import { getReviewQueue, reviewProduct } from "@/services/admin-products.service";
import { ApiError } from "@/lib/api-client";
export const productKeys = {
  all: ["products"] as const,
  mine: (page?: number, status?: string) =>
    page === undefined
      ? (["products", "mine"] as const)
      : (["products", "mine", { page, status: status ?? null }] as const),
  detail: (id: string) => ["products", "detail", id] as const,
  admin: () => ["products", "admin"] as const,
};
function err(e: unknown) {
  return e instanceof ApiError ? e.message : "Request failed. Please try again.";
}
export function useMyProducts(page = 1, status?: string) {
  const { getToken } = useAuth();
  return useQuery({
    queryKey: productKeys.mine(page, status),
    queryFn: async () => getMyProducts(await getToken(), page, status),
  });
}
export function useProduct(id: string) {
  const { getToken } = useAuth();
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: async () => getProduct(id, await getToken()),
    enabled: Boolean(id),
  });
}
function useProductMutation<T>(
  action: (token: string | null, input: T) => Promise<unknown>,
  success: string,
) {
  const { getToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: T) => action(await getToken(), input),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: productKeys.all });
      toast.success(success);
    },
    onError: (e) => toast.error(err(e)),
  });
}
export function useCreateProduct() {
  const { getToken } = useAuth();
  return useMutation({
    mutationFn: async (input: Pick<Product, "title" | "description" | "priceInCents">) =>
      createProduct(input, await getToken()),
    onSuccess: async () => {
      toast.success("Draft created.");
    },
    onError: (e) => toast.error(err(e)),
  });
}
export function useUpdateProduct(id: string) {
  return useProductMutation(
    (token, input: Partial<Pick<Product, "title" | "description" | "priceInCents">>) =>
      updateProduct(id, input, token),
    "Product saved.",
  );
}
export function useDeleteProduct(id: string) {
  return useProductMutation((token) => deleteProduct(id, token), "Product deleted.");
}
export function useSubmitProduct(id: string) {
  return useProductMutation(
    (token) => productAction(id, "submit", token),
    "Product submitted for review.",
  );
}
export function useWithdrawProduct(id: string) {
  return useProductMutation((token) => productAction(id, "withdraw", token), "Product withdrawn.");
}
export function useAdminProducts(status = "PENDING_REVIEW") {
  const { getToken } = useAuth();
  return useQuery({
    queryKey: [...productKeys.admin(), status],
    queryFn: async () => getReviewQueue(await getToken(), status),
  });
}
export function useReviewProduct() {
  return useProductMutation(
    (token, input: { id: string; action: "approve" | "reject" | "unpublish"; reason?: string }) =>
      reviewProduct(input.id, input.action, token, input.reason),
    "Review action saved.",
  );
}
