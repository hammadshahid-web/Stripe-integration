import type { Metadata } from "next";
import { Suspense } from "react";
import { SuccessStatus } from "@/components/storefront/success-status";
import { storefrontCopy } from "@/content/storefront";

export const metadata: Metadata = {
  title: storefrontCopy.success.paidTitle,
  description: storefrontCopy.success.paidDescription,
  robots: { index: false, follow: false },
};

export default function SuccessPage() {
  return (
    <Suspense fallback={<main aria-busy="true" className="min-h-[70vh]" />}>
      <SuccessStatus />
    </Suspense>
  );
}
