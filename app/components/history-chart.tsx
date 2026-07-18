"use client";

import { useState } from "react";

import { cbcChecks, fundLenses, history, sources, type FundKey } from "@/app/data/budget";
import { formatBillions, percentChange } from "@/app/lib/budget";

type Basis = "nominal" | "real" | "resident" | "index";
const bases: { key: Basis; label: string }[] = [
  { key: "nominal", label: "Nominal" },
  { key: "real", label: "Inflation-adjusted" },
  { key: "resident", label: "Per resident" },
  { key: "index", label: "Growth index" },
];

function displayValue(value: number, year: 2016 | 2027, basis: Basis) {
  if (basis === "real") return formatBillions(year === 2016 ? value * history.inflationMultiplier : value);
  if (basis === "resident") return `$${Math.round((value * 1_000) / history.population[year]).toLocaleString()}`;
  if (basis === "index") return year === 2016 ? "100" : Math.round((value / history.values.all[2016]) * 100).toString();
  return formatBillions(value);
}

export function HistoryChart() {
  const [basis, setBasis] = useState<Basis>("nominal");
  const [lens, setLens] = useState<FundKey>("all");
  const values = history.values[lens];
  const oldDisplay = basis === "index" && lens !== "all"
    ? "100"
    : displayValue(values[2016], 2016, basis);
  const newDisplay = basis === "index" && lens !== "all"
    ? Math.round((values[2027] / values[2016]) * 100).toString()
    : displayValue(values[2027], 2027, basis);
  const change = basis === "real"
    ? percentChange(values[2016] * history.inflationMultiplier, values[2027])
    : percentChange(values[2016], values[2027]);

  return (
    <div className="history-chart">
      <div className="history-controls">
        <div className="mini-control" aria-label="Historical budget lens">
          {(Object.keys(fundLenses) as FundKey[]).map((key) => (
            <button type="button" key={key} aria-pressed={lens === key} onClick={() => setLens(key)}>{fundLenses[key].label}</button>
          ))}
        </div>
        <div className="mini-control" aria-label="Value basis">
          {bases.map((item) => (
            <button type="button" key={item.key} aria-pressed={basis === item.key} onClick={() => setBasis(item.key)}>{item.label}</button>
          ))}
        </div>
      </div>

      <div className="history-plot" aria-live="polite">
        <div className="history-year history-year--old">
          <span>FY 2016 enacted</span>
          <strong>{oldDisplay}</strong>
          <i style={{ height: `${Math.max(38, (values[2016] / values[2027]) * 100)}%` }} aria-hidden="true" />
        </div>
        <div className="history-change">
          <span>{basis === "resident" ? "per New Yorker" : basis === "real" ? "in estimated 2027 dollars" : basis === "index" ? "2016 = 100" : "current dollars"}</span>
          <strong>{change === undefined ? "—" : `${change > 0 ? "+" : ""}${Math.round(change)}%`}</strong>
        </div>
        <div className="history-year history-year--new">
          <span>FY 2027 enacted plan</span>
          <strong>{newDisplay}</strong>
          <i style={{ height: "100%" }} aria-hidden="true" />
        </div>
      </div>
      <p className="chart-note">{history.note}</p>
      <aside className="cbc-history-check">
        <div>
          <p className="eyebrow">CBC adjusted spending check</p>
          <h3>${cbcChecks.adjustedSpending.excessOverInflation}B faster than inflation</h3>
          <p>CBC adjusts State Operating Funds for off-budget shifts, timing and reclassifications. On that series, spending rises from ${cbcChecks.adjustedSpending.start}B in FY {cbcChecks.adjustedSpending.startYear} to ${cbcChecks.adjustedSpending.end}B in FY {cbcChecks.adjustedSpending.endYear}; inflation alone would put it near ${cbcChecks.adjustedSpending.inflationBenchmark}B.</p>
        </div>
        <div className="cbc-history-bars" role="img" aria-label="CBC adjusted State Operating Funds spending in 2027 compared with an inflation benchmark">
          <span><i style={{ "--cbc-width": `${(cbcChecks.adjustedSpending.inflationBenchmark / cbcChecks.adjustedSpending.end) * 100}%` } as React.CSSProperties} />Inflation path <strong>${cbcChecks.adjustedSpending.inflationBenchmark}B</strong></span>
          <span><i style={{ "--cbc-width": "100%" } as React.CSSProperties} />CBC adjusted <strong>${cbcChecks.adjustedSpending.end}B</strong></span>
        </div>
        <a href={sources.cbc2027.url} target="_blank" rel="noreferrer">Secondary analysis: CBC briefing, pages 7–8 ↗</a>
      </aside>
      <a className="source-link" href={sources.fy2016.url} target="_blank" rel="noreferrer">Source: FY 2016 and FY 2027 Financial Plans ↗</a>
    </div>
  );
}
