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
  tagline: "Developer starter kits and digital tools from independent builders.",
  navLinks: [
    { label: "Browse products", href: "/products" },
    { label: "How it works", href: "#how-it-works" },
    { label: "FAQ", href: "#faq" },
  ] satisfies SiteLink[],
  navCta: { label: "Browse products", href: "/products" },
  authNav: {
    signIn: { label: "Sign in", href: "/sign-in" },
    signUp: { label: "Get started", href: "/sign-up" },
    dashboard: { label: "Dashboard", href: "/dashboard" },
    userMenuLabel: "Open user menu",
    seller: { label: "Seller dashboard", href: "/dashboard/seller" },
  },
  dashboard: {
    title: "Dashboard",
    description: "Your account details from the LaunchKit backend.",
    accountTitle: "Account",
    accountDescriptionPrefix: "Signed in as",
    nameLabel: "Name",
    emailLabel: "Email",
    roleLabel: "Role",
    nameFallback: "Not set",
    errorTitle: "Unable to load your account",
    errorDescription: "Please refresh or sign in again if your session expired.",
    sessionExpiredToast: "Your session expired. Please sign in again.",
    notSignedInError: "You are not signed in.",
  },
  footerGroups: [
    {
      title: "Explore",
      links: [
        { label: "Browse products", href: "/products" },
        { label: "Become a seller", href: "/dashboard/seller" },
        { label: "FAQ", href: "#faq" },
        { label: "Terms", href: "/terms" },
        { label: "Privacy", href: "/privacy" },
        { label: "Refund policy", href: "/refund-policy" },
        { label: "Seller agreement", href: "/seller-agreement" },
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
    title: "LaunchKit - Developer starter kits and digital tools",
    description: "Buy and sell developer starter kits and digital tools from independent builders.",
    openGraphTitle: "LaunchKit - Buy and sell developer products",
    openGraphDescription: "A marketplace for useful developer starter kits and digital products.",
  },
} as const;
