"use client";

import { useEffect, useRef } from "react";
import { useAuth } from "@clerk/nextjs";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { siteConfig } from "@/content/site";
import { ApiError } from "@/lib/api-client";
import { getMe } from "@/services/users.service";
import type { CurrentUser } from "@/types";

export const meQueryKeys = {
  me: () => ["users", "me"] as const,
};

export function useMe() {
  const { isSignedIn, getToken } = useAuth();
  const queryClient = useQueryClient();
  const reported401 = useRef(false);

  const query = useQuery<CurrentUser, ApiError>({
    queryKey: meQueryKeys.me(),
    queryFn: async () => {
      const token = await getToken();
      if (!token)
        throw new ApiError(siteConfig.dashboard.notSignedInError, 401);
      return getMe(token);
    },
    enabled: Boolean(isSignedIn),
    staleTime: 60_000,
    retry: (failureCount, error) =>
      !(error instanceof ApiError && error.status === 401) && failureCount < 2,
  });

  useEffect(() => {
    if (query.isSuccess) {
      reported401.current = false;
      return;
    }

    if (!(query.error instanceof ApiError) || query.error.status !== 401) {
      return;
    }

    queryClient.removeQueries({ queryKey: meQueryKeys.me(), exact: true });
    if (!reported401.current) {
      reported401.current = true;
      toast.error(siteConfig.dashboard.sessionExpiredToast);
    }
  }, [query.isSuccess, query.error, queryClient]);

  return query;
}
