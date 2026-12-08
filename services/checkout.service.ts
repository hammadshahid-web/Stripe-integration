import { apiClient } from "@/lib/api-client";
import type { CheckoutResponse } from "@/types";

export function createCheckoutSession(planId: string): Promise<CheckoutResponse> {
  return apiClient<CheckoutResponse>("/stripe/checkout", {
    method: "POST",
    body: JSON.stringify({ planId }),
  });
}
