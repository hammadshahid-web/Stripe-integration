"use client";

import { Suspense, type ComponentProps, type ReactNode } from "react";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { useTheme } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import { env } from "@/lib/env";
import { QueryProvider } from "@/providers/query-provider";
import { ThemeProvider } from "@/providers/theme-provider";

type ClerkAppearance = NonNullable<ComponentProps<typeof ClerkProvider>["appearance"]>;

function ClerkThemeProvider({ children }: { children: ReactNode }) {
  const { resolvedTheme } = useTheme();

  const appearance: ClerkAppearance = {
    theme: resolvedTheme === "dark" ? dark : undefined,
    variables: {
      colorPrimary: "var(--primary)",
      colorPrimaryForeground: "var(--primary-foreground)",
      colorBackground: "var(--card)",
      colorForeground: "var(--card-foreground)",
      colorInput: "var(--background)",
      colorInputForeground: "var(--foreground)",
      colorBorder: "var(--border)",
      colorMuted: "var(--muted)",
      colorMutedForeground: "var(--muted-foreground)",
      colorRing: "var(--ring)",
      colorDanger: "var(--destructive)",
    },
    elements: {
      card: "shadow-none border border-border bg-card",
      formButtonPrimary: "bg-primary text-primary-foreground hover:opacity-90",
      footerActionLink: "text-primary hover:text-primary",
    },
  };

  return (
    <Suspense fallback={null}>
      <ClerkProvider
        publishableKey={env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
        signInUrl={env.NEXT_PUBLIC_CLERK_SIGN_IN_URL}
        signUpUrl={env.NEXT_PUBLIC_CLERK_SIGN_UP_URL}
        signInFallbackRedirectUrl={env.NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL}
        signUpFallbackRedirectUrl={env.NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL}
        appearance={appearance}
      >
        {children}
      </ClerkProvider>
    </Suspense>
  );
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <QueryProvider>
        <ClerkThemeProvider>
          {children}
          <Toaster />
        </ClerkThemeProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
