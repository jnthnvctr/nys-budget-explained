import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { RevenueMap } from "./revenue-map";

describe("RevenueMap", () => {
  it("explains the constraints and volatility behind a selected source", () => {
    render(<RevenueMap />);

    fireEvent.click(screen.getByRole("button", { name: /Federal grants/i }));
    expect(screen.getByText("Program-restricted")).toBeInTheDocument();
    expect(screen.getByText(/eligible programs and rules/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Personal income tax/i }));
    expect(screen.getByText(/bonuses and capital gains/i)).toBeInTheDocument();
    expect(screen.getByText(/Top 1.2%/i)).toBeInTheDocument();
  });
});
