"use client";

import { useCallback } from "react";
import { useAuth } from "@clerk/nextjs";
import { apiClient } from "@/lib/api-client";

type ApiClientOptions = RequestInit & { token?: string | null };

export function useApi() {
  const { getToken } = useAuth();

  return useCallback(
    async <T>(path: string, options: ApiClientOptions = {}): Promise<T> => {
      const token = options.token ?? (await getToken());
      return apiClient<T>(path, { ...options, token });
    },
    [getToken],
  );
}
