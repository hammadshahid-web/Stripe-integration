import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { H1, P } from "@/components/shared/typography";
import { checkoutCopy } from "@/content/cta";

export const metadata: Metadata = {
  title: checkoutCopy.cancel.title,
  description: checkoutCopy.cancel.description,
  robots: { index: false, follow: false },
};

export default function CancelPage() {
  return (
    <main className="flex min-h-screen items-center py-20">
      <Container className="flex flex-col items-center text-center">
        <H1>{checkoutCopy.cancel.title}</H1>
        <P className="mt-4 max-w-lg text-muted-foreground">{checkoutCopy.cancel.description}</P>
        <Button
          className="mt-8"
          variant="outline"
          nativeButton={false}
          render={<Link href="/#pricing" />}
        >
          <ArrowLeft aria-hidden="true" />
          {checkoutCopy.cancel.buttonLabel}
        </Button>
      </Container>
    </main>
  );
}
