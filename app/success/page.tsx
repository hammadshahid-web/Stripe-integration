import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { H1, P } from "@/components/shared/typography";
import { checkoutCopy } from "@/content/cta";

export const metadata: Metadata = {
  title: checkoutCopy.success.title,
  description: checkoutCopy.success.description,
  robots: { index: false, follow: false },
};

export default function SuccessPage() {
  return (
    <main className="flex min-h-screen items-center py-20">
      <Container className="flex flex-col items-center text-center">
        <span className="mb-6 grid size-16 place-items-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
          <CheckCircle2 className="size-8" aria-hidden="true" />
        </span>
        <H1>{checkoutCopy.success.title}</H1>
        <P className="mt-4 max-w-lg text-muted-foreground">{checkoutCopy.success.description}</P>
        <Button className="mt-8" nativeButton={false} render={<Link href="/" />}>
          {checkoutCopy.success.buttonLabel}
        </Button>
      </Container>
    </main>
  );
}
