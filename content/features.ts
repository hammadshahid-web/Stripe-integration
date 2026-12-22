import type { Feature } from "@/types";
import { Blocks, CreditCard, Fingerprint, PanelsTopLeft, Rocket, Waypoints } from "lucide-react";

export const featureSection = {
  eyebrow: "Everything connected",
  title: "The hard parts, already thought through.",
  description: "A cohesive foundation for the work every SaaS needs before the fun begins.",
};

export const features: Feature[] = [
  {
    icon: PanelsTopLeft,
    title: "Modern app architecture",
    description:
      "Build on Next.js App Router with a clear, maintainable structure that grows with your product.",
  },
  {
    icon: CreditCard,
    title: "Stripe-ready billing",
    description:
      "Start from a checkout flow designed for plans, subscriptions, and a clean customer journey.",
  },
  {
    icon: Blocks,
    title: "Polished UI foundations",
    description:
      "Compose consistent screens with accessible shadcn/ui components and flexible design tokens.",
  },
  {
    icon: Waypoints,
    title: "Type-safe API layer",
    description:
      "Keep requests predictable with typed service functions, validated environment, and useful errors.",
  },
  {
    icon: Fingerprint,
    title: "Auth and roles",
    description:
      "Give your application a practical starting point for protected routes, users, and permissions.",
  },
  {
    icon: Rocket,
    title: "Ready for deployment",
    description:
      "Ship with environment templates and deployment-minded defaults across the frontend and backend.",
  },
];
