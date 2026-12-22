import { ApiError, apiClient } from "@/lib/api-client";
import type { SellerProfile } from "@/types";

export interface BecomeSellerInput {
  displayName: string;
}

export async function getSeller(token: string | null): Promise<SellerProfile | null> {
  try {
    return await apiClient<SellerProfile>("/sellers/me", { token });
  } catch (error: unknown) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export function becomeSeller(input: BecomeSellerInput, token: string | null) {
  return apiClient<SellerProfile>("/sellers", {
    method: "POST",
    token,
    body: JSON.stringify(input),
  });
}

export function createOnboardingLink(country: string, token: string | null) {
  return apiClient<{ url: string }>("/sellers/me/onboarding-link", {
    method: "POST",
    token,
    body: JSON.stringify({ country }),
  });
}

export function syncSeller(token: string | null) {
  return apiClient<SellerProfile>("/sellers/me/sync", { method: "POST", token });
}

export function createDashboardLink(token: string | null) {
  return apiClient<{ url: string }>("/sellers/me/dashboard-link", { method: "POST", token });
}
