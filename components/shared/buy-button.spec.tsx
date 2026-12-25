import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { BuyButton } from "./buy-button";
import { createCheckoutSession } from "@/services/checkout.service";
import { toast } from "sonner";

vi.mock("@/services/checkout.service", () => ({ createCheckoutSession: vi.fn() }));
vi.mock("sonner", () => ({ toast: { error: vi.fn() } }));

function renderButtons() {
  const client = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <BuyButton productId="one" label="Buy one" />
      <BuyButton productId="two" label="Buy two" />
    </QueryClientProvider>,
  );
}

describe("BuyButton", () => {
  beforeEach(() => vi.clearAllMocks());

  it("shows a loading state only on the button that was clicked", async () => {
    let reject!: (reason: Error) => void;
    vi.mocked(createCheckoutSession).mockImplementation(
      () =>
        new Promise((_, fail) => {
          reject = fail;
        }),
    );
    renderButtons();
    fireEvent.click(screen.getByRole("button", { name: "Buy one" }));
    await waitFor(() =>
      expect(screen.getByRole("button", { name: /opening secure checkout/i })).toBeInTheDocument(),
    );
    expect(screen.getByRole("button", { name: /opening secure checkout/i })).toHaveAttribute(
      "aria-busy",
      "true",
    );
    expect(screen.getByRole("button", { name: "Buy two" })).toHaveAttribute("aria-busy", "false");
    reject(new Error("offline"));
    await waitFor(() => expect(toast.error).toHaveBeenCalled());
  });
});
