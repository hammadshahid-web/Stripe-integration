"use client";

import { useAuth } from "@clerk/nextjs";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { checkoutCopy } from "@/content/cta";
import { createCheckoutSession } from "@/services/checkout.service";

export function useCheckout() {
  const { getToken } = useAuth();
  return useMutation({
    mutationFn: async (productId: string) => createCheckoutSession(productId, await getToken()),
    onSuccess: (data) => {
      window.location.href = data.url;
    },
    onError: () => toast.error(checkoutCopy.errorToast),
  });
}
