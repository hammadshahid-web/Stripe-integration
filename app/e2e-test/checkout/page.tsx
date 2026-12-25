import { Suspense } from "react";
import { notFound } from "next/navigation";
import FakeCheckout from "./fake-checkout";

export const metadata = { title: "Test checkout" };

export default function FakeCheckoutPage() {
  if (process.env.E2E_MODE !== "true") notFound();
  return (
    <Suspense fallback={<main className="p-10">Loading test checkout…</main>}>
      <FakeCheckout />
    </Suspense>
  );
}
