import { apiClient } from "@/lib/api-client";
import type { CurrentUser } from "@/types";

export function getMe(token: string): Promise<CurrentUser> {
  return apiClient<CurrentUser>("/users/me", { token });
}
