export function formatBillions(value: number): string {
  const rounded = Number.isInteger(value) || value >= 100 ? value.toFixed(0) : value.toFixed(1);
  return `$${rounded}B`;
}

export function toRealDollars(
  nominalValue: number,
  targetPriceIndex: number,
  sourcePriceIndex: number,
): number {
  return nominalValue * (targetPriceIndex / sourcePriceIndex);
}

export function perResident(
  value: number | undefined,
  population: number,
): number | undefined {
  if (value === undefined || population <= 0) return undefined;
  return value / population;
}

export function percentChange(
  start: number,
  end: number,
): number | undefined {
  if (start === 0) return undefined;
  return ((end - start) / start) * 100;
}
