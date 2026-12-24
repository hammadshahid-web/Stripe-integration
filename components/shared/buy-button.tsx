"use client";

import { Loader2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useCheckout } from "@/hooks/use-checkout";
import { buyButtonCopy } from "@/content/cta";
import { cn } from "@/lib/utils";

type BuyButtonVariant = NonNullable<Parameters<typeof buttonVariants>[0]>["variant"];

interface BuyButtonProps {
  productId: string;
  label: string;
  variant?: BuyButtonVariant;
  className?: string;
}

export function BuyButton({ productId, label, variant = "default", className }: BuyButtonProps) {
  const { mutate, isPending } = useCheckout();

  return (
    <Button
      className={cn("w-full", className)}
      type="button"
      variant={variant}
      disabled={isPending}
      aria-busy={isPending}
      onClick={() => mutate(productId)}
    >
      {isPending ? <Loader2 className="animate-spin" aria-hidden="true" /> : null}
      {isPending ? buyButtonCopy.processing : label}
    </Button>
  );
}
