import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { OutlookChart } from "./outlook-chart";

describe("OutlookChart", () => {
  it("shows official gaps separately from the enacted year", () => {
    render(<OutlookChart />);
    expect(screen.getByText("$31.7B")).toBeInTheDocument();
    expect(screen.getByText(/official projection, not a stress scenario/i)).toBeInTheDocument();
    expect(screen.getByText("$15.1B")).toBeInTheDocument();
  });
});
