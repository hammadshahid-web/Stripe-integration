import { notFound } from "next/navigation";
import FakeConnect from "../fake-connect";

export const metadata = { title: "Test Stripe Connect dashboard" };

export default function FakeConnectDashboardPage() {
  if (process.env.E2E_MODE !== "true") notFound();
  return <FakeConnect mode="dashboard" />;
}
