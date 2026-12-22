"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { sellerCopy } from "@/content/seller";
import { meQueryKeys, useMe } from "@/hooks/use-me";
import { ApiError } from "@/lib/api-client";
import {
  becomeSeller,
  createDashboardLink,
  createOnboardingLink,
  getSeller,
  syncSeller,
} from "@/services/sellers.service";
import type { SellerProfile } from "@/types";

export const sellerQueryKeys = {
  all: ["sellers"] as const,
  me: () => [...sellerQueryKeys.all, "me"] as const,
};

function showSellerError(error: unknown, fallback: string) {
  if (error instanceof ApiError && error.status === 401) {
    toast.error(sellerCopy.page.sessionExpired);
  } else if (error instanceof ApiError && error.status === 503) {
    toast.error(sellerCopy.page.unavailable);
  } else if (error instanceof ApiError && error.status === 422) {
    toast.error(error.message);
  } else {
    toast.error(fallback);
  }
}

export function useSeller() {
  const { isSignedIn, getToken } = useAuth();
  const me = useMe();
  const reportedFailure = useRef<number | null>(null);
  const query = useQuery<SellerProfile | null, ApiError>({
    queryKey: sellerQueryKeys.me(),
    queryFn: async () => getSeller(await getToken()),
    enabled: Boolean(isSignedIn && (me.data?.role === "SELLER" || me.data?.role === "ADMIN")),
    staleTime: 30_000,
    retry: (failureCount, error) =>
      !(error instanceof ApiError && [401, 503].includes(error.status)) && failureCount < 2,
  });
  useEffect(() => {
    if (!(query.error instanceof ApiError) || ![401, 503].includes(query.error.status)) {
      reportedFailure.current = null;
      return;
    }
    if (reportedFailure.current === query.error.status) return;
    reportedFailure.current = query.error.status;
    toast.error(
      query.error.status === 401 ? sellerCopy.page.sessionExpired : sellerCopy.page.unavailable,
    );
  }, [query.error]);
  return query;
}

export function useBecomeSeller() {
  const { getToken } = useAuth();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (displayName: string) => becomeSeller({ displayName }, await getToken()),
    onSuccess: async (seller) => {
      queryClient.setQueryData(sellerQueryKeys.me(), seller);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: meQueryKeys.me() }),
        queryClient.invalidateQueries({ queryKey: sellerQueryKeys.me() }),
      ]);
      toast.success(sellerCopy.toasts.becomeSellerSuccess);
    },
    onError: (error: unknown) => showSellerError(error, sellerCopy.page.errorDescription),
  });
}

export function useOnboardingLink() {
  const { getToken } = useAuth();
  return useMutation({
    mutationFn: async (country: string) => createOnboardingLink(country, await getToken()),
    onSuccess: ({ url }) => {
      window.location.href = url;
    },
    onError: (error: unknown) => showSellerError(error, sellerCopy.page.onboardingError),
  });
}

export function useSyncSeller() {
  const { getToken } = useAuth();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => syncSeller(await getToken()),
    onSuccess: (seller) => queryClient.setQueryData(sellerQueryKeys.me(), seller),
    onError: (error: unknown) => showSellerError(error, sellerCopy.page.syncError),
  });
}

export function useDashboardLink() {
  const { getToken } = useAuth();
  return useMutation({
    mutationFn: async () => createDashboardLink(await getToken()),
    onSuccess: ({ url }) => {
      window.open(url, "_blank", "noopener,noreferrer");
    },
    onError: (error: unknown) => showSellerError(error, sellerCopy.page.dashboardError),
  });
}

export function useSellerNavRole() {
  const { data } = useMe();
  return data?.role;
}

export function useSellerReturnCheck() {
  const { mutateAsync } = useSyncSeller();
  const started = useRef(false);
  const [state, setState] = useState<{
    seller: SellerProfile | null;
    checking: boolean;
    attempts: number;
  }>({
    seller: null,
    checking: true,
    attempts: 0,
  });
  const check = useCallback(async () => {
    setState((current) => ({ ...current, checking: true }));
    for (let attempt = 1; attempt <= 4; attempt += 1) {
      try {
        const seller = await mutateAsync();
        setState({
          seller,
          checking: seller.onboardingStatus === "PENDING" && attempt < 4,
          attempts: attempt,
        });
        if (seller.onboardingStatus !== "PENDING" || attempt === 4) return;
      } catch {
        setState((current) => ({ ...current, checking: false, attempts: attempt }));
        return;
      }
      await new Promise<void>((resolve) => window.setTimeout(resolve, 2_000));
    }
  }, [mutateAsync]);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void check();
  }, [check]);
  return { ...state, checkAgain: check };
}
