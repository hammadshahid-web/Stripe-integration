"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { ClerkLoaded, ClerkLoading, Show, UserButton } from "@clerk/nextjs";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Muted } from "@/components/shared/typography";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/content/site";
import { sellerCopy } from "@/content/seller";
import { useSellerNavRole } from "@/hooks/use-seller";

export function MobileNav() {
  const role = useSellerNavRole();
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label={siteConfig.accessibility.openNavigation}
          />
        }
      >
        <Menu aria-hidden="true" />
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>{siteConfig.name}</SheetTitle>
        </SheetHeader>
        <nav
          aria-label={siteConfig.accessibility.mainNavigation}
          className="flex flex-col gap-4 px-4"
        >
          {siteConfig.navLinks.map((link) => (
            <SheetClose
              key={link.href}
              render={
                <Link
                  className="rounded-sm py-1 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  href={link.href}
                />
              }
            >
              <Muted as="span">{link.label}</Muted>
            </SheetClose>
          ))}

          <div className="mt-2 border-t border-border pt-4">
            <ClerkLoading>
              <div className="space-y-2">
                <Skeleton className="h-9 w-full" />
                <Skeleton className="h-9 w-full" />
              </div>
            </ClerkLoading>
            <ClerkLoaded>
              <Show when="signed-out">
                <div className="flex flex-col gap-2">
                  <SheetClose
                    render={
                      <Link
                        className={cn(buttonVariants({ variant: "outline" }), "w-full")}
                        href={siteConfig.authNav.signIn.href}
                      />
                    }
                  >
                    {siteConfig.authNav.signIn.label}
                  </SheetClose>
                  <SheetClose
                    render={
                      <Link
                        className={cn(buttonVariants(), "w-full")}
                        href={siteConfig.authNav.signUp.href}
                      />
                    }
                  >
                    {siteConfig.authNav.signUp.label}
                  </SheetClose>
                </div>
              </Show>
              <Show when="signed-in">
                <div className="flex flex-col gap-2">
                  {role === "BUYER" ? (
                    <SheetClose
                      render={
                        <Link
                          className={cn(buttonVariants({ variant: "outline" }), "w-full")}
                          href={siteConfig.authNav.seller.href}
                        />
                      }
                    >
                      {sellerCopy.navigation.becomeSeller}
                    </SheetClose>
                  ) : null}
                  {role === "SELLER" || role === "ADMIN" ? (
                    <SheetClose
                      render={
                        <Link
                          className={cn(buttonVariants({ variant: "outline" }), "w-full")}
                          href={siteConfig.authNav.seller.href}
                        />
                      }
                    >
                      {sellerCopy.navigation.sellerDashboard}
                    </SheetClose>
                  ) : null}
                  <div className="flex items-center justify-between gap-3">
                    <SheetClose
                      render={
                        <Link
                          className={cn(buttonVariants({ variant: "outline" }), "flex-1")}
                          href={siteConfig.authNav.dashboard.href}
                        />
                      }
                    >
                      {siteConfig.authNav.dashboard.label}
                    </SheetClose>
                    <UserButton />
                  </div>
                </div>
              </Show>
            </ClerkLoaded>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
