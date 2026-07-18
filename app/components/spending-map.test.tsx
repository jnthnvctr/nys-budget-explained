import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SpendingMap } from "./spending-map";

describe("SpendingMap", () => {
  it("reveals the funding mix behind a spending category", () => {
    render(<SpendingMap />);
    fireEvent.click(screen.getByRole("button", { name: /Health, 27%/i }));
    expect(screen.getByText(/All Funds looks very different/i)).toBeInTheDocument();
    expect(screen.getByText(/federal-supported/i)).toBeInTheDocument();
  });
});
