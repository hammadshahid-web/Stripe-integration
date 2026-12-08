import Link from "next/link";
import { Container } from "@/components/shared/container";
import { Logo } from "@/components/shared/logo";
import { H3, P, Small } from "@/components/shared/typography";
import { siteConfig } from "@/content/site";
import { CopyrightYear } from "@/components/layout/copyright-year";

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-card/20 py-12 md:py-14">
      <Container>
        <div className="grid gap-10 sm:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <P className="mt-4 text-sm text-muted-foreground">{siteConfig.tagline}</P>
          </div>
          {siteConfig.footerGroups.map((group) => (
            <div key={group.title}>
              <H3 className="text-sm tracking-normal">{group.title}</H3>
              <nav aria-label={group.title} className="mt-4 flex flex-col items-start gap-3">
                {group.links.map((link) => (
                  <Link
                    key={link.href}
                    className="rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    href={link.href}
                    target={"external" in link && link.external ? "_blank" : undefined}
                    rel={"external" in link && link.external ? "noopener noreferrer" : undefined}
                  >
                    <Small>{link.label}</Small>
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>
        <div className="mt-10 border-t border-border/60 pt-6">
          <CopyrightYear />
        </div>
      </Container>
    </footer>
  );
}
