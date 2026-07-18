import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MtaExplainer } from "./mta-explainer";

describe("MtaExplainer", () => {
  it("distinguishes dedicated MTA resources from flexible state money", () => {
    render(<MtaExplainer />);
    expect(screen.getByText("$11.3B")).toBeInTheDocument();
    expect(screen.getByText(/cannot simply be repurposed/i)).toBeInTheDocument();
    expect(screen.getByText(/capital lockbox/i)).toBeInTheDocument();
  });
});
