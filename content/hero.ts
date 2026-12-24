export interface HeroContent {
  eyebrow: string;
  title: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  trustPoints: string[];
  preview: {
    filename: string;
    status: string;
    title: string;
    subtitle: string;
    metricLabel: string;
    metricValue: string;
    accessibilityDescription: string;
    codeLines: string[];
  };
}

export const heroContent: HeroContent = {
  eyebrow: "A marketplace for practical developer products",
  title: "Buy and sell developer starter kits.",
  description:
    "Find useful starter kits and digital tools from independent developers, or publish your own product and sell it through secure Stripe checkout.",
  primaryCtaLabel: "Browse products",
  primaryCtaHref: "/products",
  secondaryCtaLabel: "Start selling",
  secondaryCtaHref: "/dashboard/seller",
  trustPoints: ["Secure Stripe checkout", "Instant digital delivery", "Independent sellers"],
  preview: {
    filename: "marketplace/products",
    status: "Published",
    title: "Developer starter kits",
    subtitle: "Tools made by independent builders.",
    metricLabel: "Marketplace",
    metricValue: "Build. Share. Sell.",
    accessibilityDescription: "A preview of the developer product marketplace.",
    codeLines: [
      "import { Dashboard } from '@/components'",
      "",
      "export default function Page() {",
      "  return <Dashboard />",
      "}",
    ],
  },
};
