import { describe, expect, it } from "vitest";

import {
  formatBillions,
  percentChange,
  perResident,
  toRealDollars,
} from "./budget";

describe("budget transformations", () => {
  it("formats billions without false precision", () => {
    expect(formatBillions(277.02)).toBe("$277B");
    expect(formatBillions(14.7)).toBe("$14.7B");
  });

  it("converts nominal values into the selected year's dollars", () => {
    expect(toRealDollars(100, 300, 250)).toBeCloseTo(120);
  });

  it("calculates per-resident values and preserves missing data", () => {
    expect(perResident(100_000_000_000, 20_000_000)).toBe(5_000);
    expect(perResident(undefined, 20_000_000)).toBeUndefined();
  });

  it("calculates percent change without treating a zero base as valid", () => {
    expect(percentChange(100, 125)).toBe(25);
    expect(percentChange(0, 125)).toBeUndefined();
  });
});
