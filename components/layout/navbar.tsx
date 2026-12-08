import Link from "next/link";
import { Container } from "@/components/shared/container";
import { Logo } from "@/components/shared/logo";
import { Muted } from "@/components/shared/typography";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/content/site";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav aria-label={siteConfig.accessibility.mainNavigation} className="hidden items-center gap-7 md:flex">
          {siteConfig.navLinks.map((link) => <Link key={link.href} className="rounded-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" href={link.href}><Muted as="span">{link.label}</Muted></Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button size="sm" className="hidden sm:inline-flex" nativeButton={false} render={<Link href={siteConfig.navCta.href} />}>{siteConfig.navCta.label}</Button>
          <div className="md:hidden"><MobileNav /></div>
        </div>
      </Container>
    </header>
  );
}
