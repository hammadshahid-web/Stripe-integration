import type { LucideIcon } from "lucide-react";

export type PlanId = "basic" | "pro" | "bundle";

export interface Plan {
  id: PlanId;
  name: string;
  description: string;
  price: number;
  features: string[];
  cta: string;
  highlighted: boolean;
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatarInitials: string;
}

export interface CheckoutResponse {
  url: string;
}

export type UserRole = "BUYER" | "SELLER" | "ADMIN";

export interface CurrentUser {
  id: string;
  email: string;
  name: string | null;
  role: UserRole;
}

export type SellerOnboardingStatus = "NOT_STARTED" | "PENDING" | "COMPLETE" | "RESTRICTED";

export interface SellerProfile {
  displayName: string;
  country: string | null;
  onboardingStatus: SellerOnboardingStatus;
  chargesEnabled: boolean;
  payoutsEnabled: boolean;
  requirementsDue: boolean;
  lastSyncedAt: string | null;
}
