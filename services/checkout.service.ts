import { apiClient } from "@/lib/api-client";
import type { CheckoutResponse } from "@/types";

export function createCheckoutSession(
  productId: string,
  token?: string | null,
): Promise<CheckoutResponse> {
  return apiClient<CheckoutResponse>("/checkout", {
    method: "POST",
    token,
    body: JSON.stringify({ productId }),
  });
}
