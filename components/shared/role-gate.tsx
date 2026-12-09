"use client";

import type { ReactNode } from "react";
import { useMe } from "@/hooks/use-me";
import type { UserRole } from "@/types";

interface RoleGateProps {
  allow: UserRole[];
  children: ReactNode;
  fallback?: ReactNode;
}

export function RoleGate({ allow, children, fallback = null }: RoleGateProps) {
  // UX only. The backend is the real authority and enforces roles on every request.
  const { data: user } = useMe();
  if (!user || !allow.includes(user.role)) return <>{fallback}</>;
  return <>{children}</>;
}
