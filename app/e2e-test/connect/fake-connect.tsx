"use client";

import Link from "next/link";

export default function FakeConnect({ mode }: { mode: "onboarding" | "dashboard" }) {
  return (
    <main className="mx-auto max-w-xl space-y-5 px-6 py-16">
      <h1 className="text-3xl font-semibold">Test Stripe Connect {mode}</h1>
      <p>This local-only screen replaces Stripe Connect during automated tests.</p>
      <Link className="underline" href="/dashboard/seller">
        Return to seller dashboard
      </Link>
    </main>
  );
}
