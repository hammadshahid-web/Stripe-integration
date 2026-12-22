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
  eyebrow: "The SaaS starter kit built to ship",
  title: "Your next big idea, already in motion.",
  description:
    "Skip the setup spiral. LaunchKit gives you a production-ready Next.js and NestJS foundation with auth, Stripe billing, and a dashboard that is ready for your product.",
  primaryCtaLabel: "Choose your plan",
  primaryCtaHref: "#pricing",
  secondaryCtaLabel: "Explore the toolkit",
  secondaryCtaHref: "#features",
  trustPoints: ["Instant digital delivery", "Lifetime updates", "14-day refund window"],
  preview: {
    filename: "app/dashboard/page.tsx",
    status: "Preview workspace",
    title: "Welcome back",
    subtitle: "Your workspace is ready to grow.",
    metricLabel: "Sample monthly revenue",
    metricValue: "$12,840",
    accessibilityDescription: "A preview of the LaunchKit dashboard and code workspace.",
    codeLines: [
      "import { Dashboard } from '@/components'",
      "",
      "export default function Page() {",
      "  return <Dashboard />",
      "}",
    ],
  },
};
