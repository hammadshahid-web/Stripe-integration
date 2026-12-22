import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { getMe } from "@/services/users.service";

export const metadata = { robots: { index: false, follow: false } };

export default function AdminProductsLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<AdminProductsLoading />}>
      <AdminProductsAccess>{children}</AdminProductsAccess>
    </Suspense>
  );
}

async function AdminProductsAccess({ children }: { children: ReactNode }) {
  const { getToken } = await auth();
  try {
    const me = await getMe((await getToken()) ?? "");
    if (me.role !== "ADMIN") redirect("/dashboard");
  } catch {
    redirect("/dashboard");
  }
  return children;
}

function AdminProductsLoading() {
  return (
    <main className="mx-auto max-w-5xl space-y-4 px-6 py-12" aria-busy="true" aria-live="polite">
      <div className="h-10 w-56 animate-pulse rounded bg-muted" />
      <div className="h-8 w-72 animate-pulse rounded bg-muted/70" />
      <div className="h-48 animate-pulse rounded-lg border bg-muted/50" />
      <span className="sr-only">Loading admin products…</span>
    </main>
  );
}
