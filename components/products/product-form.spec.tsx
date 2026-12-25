import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProductForm } from "./product-form";

describe("ProductForm", () => {
  it("shows a price validation message and does not submit invalid input", () => {
    const onSubmit = vi.fn();
    render(<ProductForm busy={false} onSubmit={onSubmit} />);
    fireEvent.change(screen.getByLabelText("Price (USD)"), { target: { value: "2.999" } });
    fireEvent.submit(screen.getByRole("button", { name: "Save draft" }).closest("form")!);
    expect(screen.getByRole("alert")).toHaveTextContent("up to two decimal places");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("submits the validated form as cents", () => {
    const onSubmit = vi.fn();
    render(<ProductForm busy={false} onSubmit={onSubmit} />);
    fireEvent.change(screen.getByLabelText("Title"), { target: { value: "Test item" } });
    fireEvent.change(screen.getByLabelText("Description"), {
      target: { value: "A sufficiently long product description." },
    });
    fireEvent.change(screen.getByLabelText("Price (USD)"), { target: { value: "19.50" } });
    fireEvent.submit(screen.getByRole("button", { name: "Save draft" }).closest("form")!);
    expect(onSubmit).toHaveBeenCalledWith({
      title: "Test item",
      description: "A sufficiently long product description.",
      priceInCents: 1950,
    });
  });
});
