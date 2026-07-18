import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HistoryChart } from "./history-chart";

describe("HistoryChart", () => {
  it("changes the value basis without hiding the comparison caveat", () => {
    render(<HistoryChart />);
    expect(screen.getByText("$152B")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Inflation-adjusted" }));
    expect(screen.getByText("$212B")).toBeInTheDocument();
    expect(screen.getByText(/Inflation and population views are estimates/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Per resident" }));
    expect(screen.getByText(/per New Yorker/i)).toBeInTheDocument();
  });
});
