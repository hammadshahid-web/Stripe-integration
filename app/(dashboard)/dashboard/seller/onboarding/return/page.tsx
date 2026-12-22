import type { Metadata } from "next";
import { OnboardingReturnClient } from "./return-client";
import { sellerCopy } from "@/content/seller";

export const metadata: Metadata = {
  title: sellerCopy.returnPage.title,
  robots: { index: false, follow: false },
};

export default function SellerOnboardingReturnPage() {
  return <OnboardingReturnClient />;
}
