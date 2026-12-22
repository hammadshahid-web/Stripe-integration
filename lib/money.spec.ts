import { describe, expect, it } from "vitest";
import { dollarsToCents, formatCents } from "./money";

describe("money helpers", () => {
  it.each([
    ["1", 100],
    ["1.2", 120],
    ["12.34", 1234],
    ["1000.00", 100000],
  ])("converts %s dollars to integer cents", (input, expected) => {
    expect(dollarsToCents(input)).toBe(expected);
  });

  it.each(["", "01.00", "-1", "1.234", "1.2.3"])("rejects invalid amount %s", (input) => {
    expect(() => dollarsToCents(input)).toThrow();
  });

  it("formats integer cents as currency", () => {
    expect(formatCents(1234, "USD")).toContain("12.34");
  });

  it("rejects unsafe cent amounts", () => {
    expect(() => formatCents(Number.MAX_SAFE_INTEGER + 1)).toThrow(
      "Amount must be a safe integer in cents.",
    );
  });
});
