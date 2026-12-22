"use client";

import { useSyncExternalStore } from "react";
import { Small } from "@/components/shared/typography";
import { siteConfig } from "@/content/site";

function subscribe() {
  return () => undefined;
}

export function CopyrightYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null,
  );
  return (
    <Small>
      © {year ?? ""} {siteConfig.name}. {siteConfig.copyright}
    </Small>
  );
}
