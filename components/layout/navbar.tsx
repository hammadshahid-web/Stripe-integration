"use client";

import Link from "next/link";
import { ClerkLoaded, ClerkLoading, Show, UserButton } from "@clerk/nextjs";
import { Container } from "@/components/shared/container";
import { Logo } from "@/components/shared/logo";
import { Muted } from "@/components/shared/typography";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { siteConfig } from "@/content/site";
import { sellerCopy } from "@/content/seller";
import { useSellerNavRole } from "@/hooks/use-seller";

export function Navbar() {
  const role = useSellerNavRole();
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav
          aria-label={siteConfig.accessibility.mainNavigation}
          className="hidden items-center gap-7 md:flex"
        >
          {siteConfig.navLinks.map((link) => (
            <Link
              key={link.href}
              className="rounded-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              href={link.href}
            >
              <Muted as="span">{link.label}</Muted>
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <div className="hidden min-w-[180px] items-center justify-end gap-2 sm:flex">
            <ClerkLoading>
              <Skeleton className="h-9 w-20" />
              <Skeleton className="h-9 w-24" />
            </ClerkLoading>
            <ClerkLoaded>
              <Show when="signed-out">
                <Button
                  variant="ghost"
                  size="sm"
                  nativeButton={false}
                  render={<Link href={siteConfig.authNav.signIn.href} />}
                >
                  {siteConfig.authNav.signIn.label}
                </Button>
                <Button
                  size="sm"
                  nativeButton={false}
                  render={<Link href={siteConfig.authNav.signUp.href} />}
                >
                  {siteConfig.authNav.signUp.label}
                </Button>
              </Show>
              <Show when="signed-in">
                {role === "BUYER" ? (
                  <Button
                    variant="outline"
                    size="sm"
                    nativeButton={false}
                    render={<Link href={siteConfig.authNav.seller.href} />}
                  >
                    {sellerCopy.navigation.becomeSeller}
                  </Button>
                ) : null}
                {role === "SELLER" || role === "ADMIN" ? (
                  <Button
                    variant="outline"
                    size="sm"
                    nativeButton={false}
                    render={<Link href={siteConfig.authNav.seller.href} />}
                  >
                    {sellerCopy.navigation.sellerDashboard}
                  </Button>
                ) : null}
                <Button
                  variant="ghost"
                  size="sm"
                  nativeButton={false}
                  render={<Link href={siteConfig.authNav.dashboard.href} />}
                >
                  {siteConfig.authNav.dashboard.label}
                </Button>
                <UserButton />
              </Show>
            </ClerkLoaded>
          </div>

          <div className="md:hidden">
            <MobileNav />
          </div>
        </div>
      </Container>
    </header>
  );
}
