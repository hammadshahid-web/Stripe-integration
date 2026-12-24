import type { Metadata } from "next";
import { DownloadRedeemer } from "@/components/storefront/download-redeemer";
import { storefrontCopy } from "@/content/storefront";

export const metadata: Metadata = {
  title: storefrontCopy.download.title,
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};
export default function DownloadPage() {
  return <DownloadRedeemer />;
}
