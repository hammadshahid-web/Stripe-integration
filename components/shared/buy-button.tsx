"use client";

import { Loader2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useCheckout } from "@/hooks/use-checkout";
import { buyButtonCopy } from "@/content/cta";
import type { PlanId } from "@/types";

type BuyButtonVariant = NonNullable<Parameters<typeof buttonVariants>[0]>["variant"];

interface BuyButtonProps {
  planId: PlanId;
  label: string;
  variant?: BuyButtonVariant;
}

export function BuyButton({ planId, label, variant = "default" }: BuyButtonProps) {
  const { mutate, isPending, pendingPlanId } = useCheckout();
  const isLoading = isPending && pendingPlanId === planId;

  return (
    <Button
      className="w-full"
      type="button"
      variant={variant}
      disabled={pendingPlanId !== null}
      aria-busy={isLoading}
      onClick={() => mutate(planId)}
    >
      {isLoading ? <Loader2 className="animate-spin" aria-hidden="true" /> : null}
      {isLoading ? buyButtonCopy.processing : label}
    </Button>
  );
}
