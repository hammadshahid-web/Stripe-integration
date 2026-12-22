import type { Metadata } from "next";
import { OnboardingRefreshClient } from "./refresh-client";
import { sellerCopy } from "@/content/seller";

export const metadata: Metadata = {
  title: sellerCopy.refreshPage.title,
  robots: { index: false, follow: false },
};

export default function SellerOnboardingRefreshPage() {
  return <OnboardingRefreshClient />;
}
