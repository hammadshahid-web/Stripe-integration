import type { Feature } from "@/types";
import { Blocks, CreditCard, Fingerprint, PanelsTopLeft, Rocket, Waypoints } from "lucide-react";

export const featureSection = {
  eyebrow: "Made for creators and buyers",
  title: "A better way to find and sell digital products.",
  description:
    "Discover useful starter kits, pay securely, and get your files as soon as your order is ready.",
};

export const features: Feature[] = [
  {
    icon: PanelsTopLeft,
    title: "Curated developer products",
    description: "Browse starter kits and digital resources from independent sellers.",
  },
  {
    icon: CreditCard,
    title: "Secure Stripe checkout",
    description: "Pay through Stripe Checkout and receive a private download link after payment.",
  },
  {
    icon: Blocks,
    title: "Simple buyer library",
    description: "Find completed purchases again and request a fresh download link when needed.",
  },
  {
    icon: Waypoints,
    title: "Seller product tools",
    description: "Upload product files and cover images, then submit listings for review.",
  },
  {
    icon: Fingerprint,
    title: "Clear seller reporting",
    description: "Track orders, fees, refunds, and net sales from a private seller dashboard.",
  },
  {
    icon: Rocket,
    title: "Trust and review",
    description:
      "Listings are reviewed, and order issues can be escalated for marketplace support.",
  },
];
