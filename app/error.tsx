"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { H1, Muted } from "@/components/shared/typography";
import { pageCopy } from "@/content/cta";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <H1>{pageCopy.errorTitle}</H1>
      <Muted className="mt-4">{pageCopy.errorDescription}</Muted>
      <div className="mt-8 flex gap-3">
        <Button type="button" onClick={reset}>
          {pageCopy.retry}
        </Button>
        <Button variant="outline" nativeButton={false} render={<Link href="/" />}>
          {pageCopy.backHome}
        </Button>
      </div>
    </main>
  );
}
