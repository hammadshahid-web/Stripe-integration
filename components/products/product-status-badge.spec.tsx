import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProductStatusBadge } from "./product-status-badge";

describe("ProductStatusBadge", () => {
  it.each([
    ["DRAFT", "Draft"],
    ["PENDING_REVIEW", "Pending review"],
    ["PUBLISHED", "Published"],
    ["REJECTED", "Rejected"],
    ["ARCHIVED", "Archived"],
  ] as const)("renders %s status", (status, label) => {
    render(<ProductStatusBadge status={status} />);
    expect(screen.getByText(label)).toBeInTheDocument();
  });
});
