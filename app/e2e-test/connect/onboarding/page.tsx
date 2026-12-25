import { notFound } from "next/navigation";
import FakeConnect from "../fake-connect";

export const metadata = { title: "Test Stripe Connect onboarding" };

export default function FakeConnectOnboardingPage() {
  if (process.env.E2E_MODE !== "true") notFound();
  return <FakeConnect mode="onboarding" />;
}
