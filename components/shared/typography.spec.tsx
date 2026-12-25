import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { H1, Lead } from "./typography";

describe("typography components", () => {
  it("keeps semantic heading tags and merges caller classes", () => {
    render(<H1 className="custom">Catalog</H1>);
    expect(screen.getByRole("heading", { name: "Catalog", level: 1 })).toHaveClass("custom");
  });

  it("supports a polymorphic tag", () => {
    render(<Lead as="h2">Explore</Lead>);
    expect(screen.getByRole("heading", { name: "Explore", level: 2 })).toBeInTheDocument();
  });
});
