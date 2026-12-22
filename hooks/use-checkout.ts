"use client";

import { useMutation } from "@tanstack/react-query";
import { useSyncExternalStore } from "react";
import { toast } from "sonner";
import type { PlanId } from "@/types";
import { checkoutCopy } from "@/content/cta";
import { createCheckoutSession } from "@/services/checkout.service";

let activeCheckoutPlanId: PlanId | null = null;
const checkoutListeners = new Set<() => void>();

function setActiveCheckoutPlanId(planId: PlanId | null) {
  activeCheckoutPlanId = planId;
  checkoutListeners.forEach((listener) => listener());
}

function subscribeToCheckout(listener: () => void) {
  checkoutListeners.add(listener);
  return () => checkoutListeners.delete(listener);
}

function getActiveCheckoutPlanId() {
  return activeCheckoutPlanId;
}

export function useCheckout() {
  const pendingPlanId = useSyncExternalStore(
    subscribeToCheckout,
    getActiveCheckoutPlanId,
    () => null,
  );
  const mutation = useMutation({
    mutationFn: (planId: PlanId) => createCheckoutSession(planId),
    onMutate: (planId) => setActiveCheckoutPlanId(planId),
    onSuccess: (data) => {
      window.location.href = data.url;
    },
    onError: () => {
      toast.error(checkoutCopy.errorToast);
    },
    onSettled: () => setActiveCheckoutPlanId(null),
  });

  return { ...mutation, isPending: mutation.isPending, pendingPlanId };
}
