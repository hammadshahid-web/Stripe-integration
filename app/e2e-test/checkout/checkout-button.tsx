"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutButton({ sessionId }: { sessionId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("buyer@example.test");

  async function pay() {
    setBusy(true);
    setError("");
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/__e2e/checkout/${encodeURIComponent(sessionId)}/complete`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        },
      );
      if (!response.ok) throw new Error("Test payment could not be completed.");
      router.push(`/success?session_id=${encodeURIComponent(sessionId)}`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Test payment failed.");
      setBusy(false);
    }
  }

  return (
    <div className="space-y-3">
      <label className="block">
        Receipt email
        <input
          className="mt-1 block rounded border bg-background p-2"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.currentTarget.value)}
        />
      </label>
      <button
        type="button"
        disabled={busy}
        onClick={() => void pay()}
        className="rounded-md bg-primary px-5 py-3 text-primary-foreground"
      >
        {busy ? "Processing…" : "Complete test payment"}
      </button>
      {error ? <p role="alert">{error}</p> : null}
    </div>
  );
}
