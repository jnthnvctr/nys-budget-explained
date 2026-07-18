import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FederalBridge } from "./federal-bridge";

describe("FederalBridge", () => {
  it("shows that a federal loss becomes a state choice rather than free savings", () => {
    render(<FederalBridge />);
    expect(screen.getByText(/Replace it with state money/i)).toBeInTheDocument();
    expect(screen.getByText(/Reduce eligibility or services/i)).toBeInTheDocument();
    expect(screen.getByText("$11.4B")).toBeInTheDocument();
  });
});
