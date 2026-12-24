import type { Metadata } from "next";
import { Container } from "@/components/shared/container";
import { H1, P } from "@/components/shared/typography";
import { ResendForm } from "@/components/storefront/resend-form";
import { storefrontCopy } from "@/content/storefront";

export const metadata: Metadata = {
  title: storefrontCopy.download.emailTitle,
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};
export default function LostDownloadPage() {
  return (
    <main className="flex min-h-screen items-center py-16">
      <Container className="max-w-lg space-y-5">
        <header>
          <H1 className="text-3xl">{storefrontCopy.download.emailTitle}</H1>
          <P className="mt-3 text-muted-foreground">{storefrontCopy.download.emailDescription}</P>
        </header>
        <div className="rounded-xl border bg-card p-5">
          <ResendForm />
        </div>
      </Container>
    </main>
  );
}
