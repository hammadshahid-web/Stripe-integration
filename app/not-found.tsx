import Link from "next/link";
import { Button } from "@/components/ui/button";
import { H1, Muted } from "@/components/shared/typography";
import { pageCopy } from "@/content/cta";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <H1>{pageCopy.notFoundTitle}</H1>
      <Muted className="mt-4">{pageCopy.notFoundDescription}</Muted>
      <Button className="mt-8" nativeButton={false} render={<Link href="/" />}>
        {pageCopy.backHome}
      </Button>
    </main>
  );
}
