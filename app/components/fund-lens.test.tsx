import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FundLens } from "./fund-lens";

describe("FundLens", () => {
  it("switches among the three official budget views", () => {
    render(<FundLens />);

    const allFunds = screen.getByRole("button", { name: "All Funds" });
    const operating = screen.getByRole("button", { name: "State Operating Funds" });
    const general = screen.getByRole("button", { name: "General Fund" });

    expect(allFunds).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("$277B")).toBeInTheDocument();

    fireEvent.click(operating);
    expect(operating).toHaveAttribute("aria-pressed", "true");
    expect(allFunds).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText("$161B")).toBeInTheDocument();

    fireEvent.click(general);
    expect(general).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("$129B")).toBeInTheDocument();
  });
});
