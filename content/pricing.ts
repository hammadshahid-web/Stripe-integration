import type { Plan } from "@/types";

export const pricingSection = {
  eyebrow: "Straightforward pricing",
  title: "Choose the launch that fits.",
  description: "One payment. Your source code, ready to make your own.",
  popularLabel: "Most popular",
  priceSuffix: "USD",
  priceNote: "One-time payment",
  reassurance: "Secure payment powered by Stripe",
  billingNote: "One-time payment - Digital download delivered by email",
};

export const plans: Plan[] = [
  {
    id: "basic",
    name: "Basic",
    price: 29,
    description: "A clean, production-minded starting point for your next idea.",
    features: [
      "Next.js and NestJS foundation",
      "Dashboard UI starter",
      "Type-safe API client",
      "Personal project license",
      "Lifetime updates",
    ],
    cta: "Get Basic",
    highlighted: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: 59,
    description: "The complete toolkit for building and monetizing a SaaS.",
    features: [
      "Everything in Basic",
      "Auth and role foundations",
      "Stripe billing starter flow",
      "Commercial project license",
      "Priority email support",
      "Lifetime updates",
    ],
    cta: "Get Pro",
    highlighted: true,
  },
  {
    id: "bundle",
    name: "Bundle",
    price: 99,
    description: "More room to build, adapt, and reuse across your work.",
    features: [
      "Everything in Pro",
      "Multi-project commercial license",
      "Extended setup guides",
      "Early access to new modules",
      "Priority email support",
    ],
    cta: "Get the Bundle",
    highlighted: false,
  },
];
