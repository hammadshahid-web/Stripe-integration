export interface SiteLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface SiteLinkGroup {
  title: string;
  links: SiteLink[];
}

export const siteConfig = {
  name: "LaunchKit",
  tagline: "Ship your next SaaS with confidence.",
  navLinks: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ] satisfies SiteLink[],
  navCta: { label: "Get LaunchKit", href: "#pricing" },
  footerGroups: [
    {
      title: "Explore",
      links: [
        { label: "Features", href: "#features" },
        { label: "How it works", href: "#how-it-works" },
        { label: "Pricing", href: "#pricing" },
        { label: "FAQ", href: "#faq" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "GitHub", href: "https://github.com", external: true },
        { label: "X", href: "https://x.com", external: true },
      ],
    },
  ] satisfies SiteLinkGroup[],
  skipToContent: "Skip to content",
  accessibility: {
    mainNavigation: "Main navigation",
    openNavigation: "Open navigation menu",
    toggleTheme: "Toggle color theme",
  },
  copyright: "All rights reserved.",
  seo: {
    title: "LaunchKit - The SaaS starter kit built to ship",
    description: "Launch a production-ready SaaS with Next.js, NestJS, authentication, Stripe billing, a polished dashboard, and deployment configs.",
    openGraphTitle: "LaunchKit - Ship your next SaaS",
    openGraphDescription: "A production-ready Next.js and NestJS starter kit with auth, billing, dashboard UI, and deployment configs.",
  },
} as const;
