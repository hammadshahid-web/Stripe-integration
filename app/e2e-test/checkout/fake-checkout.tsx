"use client";

import { useSearchParams } from "next/navigation";
import CheckoutButton from "./checkout-button";

export default function FakeCheckout() {
  const sessionId = useSearchParams().get("session_id") ?? "";

  return (
    <main className="mx-auto max-w-lg space-y-5 p-10">
      <h1 className="text-3xl font-semibold">Test checkout</h1>
      <p>This local-only page does not charge a card.</p>
      {sessionId ? (
        <CheckoutButton sessionId={sessionId} />
      ) : (
        <p role="alert">Missing test session.</p>
      )}
    </main>
  );
}
