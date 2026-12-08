"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Muted } from "@/components/shared/typography";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { siteConfig } from "@/content/site";

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="ghost" size="icon" aria-label={siteConfig.accessibility.openNavigation} />}>
        <Menu aria-hidden="true" />
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader><SheetTitle>{siteConfig.name}</SheetTitle></SheetHeader>
        <nav aria-label={siteConfig.accessibility.mainNavigation} className="flex flex-col gap-4 px-4">
          {siteConfig.navLinks.map((link) => (
            <SheetClose key={link.href} render={<Link className="rounded-sm py-1 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" href={link.href} />}>
              <Muted as="span">{link.label}</Muted>
            </SheetClose>
          ))}
          <SheetClose render={<Link className={cn(buttonVariants(), "mt-2 w-full")} href={siteConfig.navCta.href} />}>{siteConfig.navCta.label}</SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
