import Link from "next/link";
import { Rocket } from "lucide-react";
import { P } from "@/components/shared/typography";
import { siteConfig } from "@/content/site";

export function Logo() {
  return (
    <Link
      href="/"
      aria-label={siteConfig.name}
      className="inline-flex items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary">
        <Rocket className="size-4" aria-hidden="true" />
      </span>
      <P as="span" className="text-base font-semibold tracking-tight text-foreground">
        {siteConfig.name}
      </P>
    </Link>
  );
}
