import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { OutlookChart } from "./outlook-chart";

describe("OutlookChart", () => {
  it("shows official gaps separately from the enacted year", () => {
    render(<OutlookChart />);
    expect(screen.getByText("$31.7B")).toBeInTheDocument();
    expect(screen.getByText(/official projection, not a stress scenario/i)).toBeInTheDocument();
    expect(screen.getAllByText("$15.1B").length).toBeGreaterThan(0);
  });

  it("labels CBC structural and recession estimates as secondary analysis", () => {
    render(<OutlookChart />);
    expect(screen.getByText(/CBC structural check/i)).toBeInTheDocument();
    expect(screen.getByText("$17.9B")).toBeInTheDocument();
    expect(screen.getByText("$22.7B")).toBeInTheDocument();
    expect(screen.getAllByText(/\$35B–\$50B/i).length).toBeGreaterThan(0);
  });
});
