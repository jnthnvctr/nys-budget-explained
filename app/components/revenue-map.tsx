"use client";

import { useState } from "react";

import { cbcChecks, revenueFamilies, sources, taxMix } from "@/app/data/budget";
import { formatBillions } from "@/app/lib/budget";

type Selected = { kind: "family"; id: string } | { kind: "tax"; id: string };

export function RevenueMap() {
  const [selected, setSelected] = useState<Selected>({ kind: "family", id: "taxes" });
  const family = selected.kind === "family" ? revenueFamilies.find((item) => item.id === selected.id) : undefined;
  const tax = selected.kind === "tax" ? taxMix.find((item) => item.id === selected.id) : undefined;

  return (
    <div className="revenue-map">
      <div className="revenue-rail" aria-label="Major revenue families">
        {revenueFamilies.map((item) => (
          <button
            type="button"
            key={item.id}
            className={`revenue-family revenue-family--${item.id}`}
            aria-pressed={selected.kind === "family" && selected.id === item.id}
            onClick={() => setSelected({ kind: "family", id: item.id })}
          >
            <span>{item.label}</span>
            <strong>{item.id === "federal" ? "All Funds only" : `${item.share}%`}</strong>
            <small>{item.id === "federal" ? "excluded from State Operating Funds" : "of State Operating receipts"}</small>
          </button>
        ))}
      </div>

      <div className="tax-breakdown">
        <div className="chart-title">
          <span>Inside state taxes</span>
          <small>Official Assembly 2026–27 forecast · $129.4B total</small>
        </div>
        <div className="tax-bars">
          {taxMix.map((item) => (
            <button
              type="button"
              key={item.id}
              style={{ "--share": `${(item.value / 129.386) * 100}%` } as React.CSSProperties}
              aria-pressed={selected.kind === "tax" && selected.id === item.id}
              onClick={() => setSelected({ kind: "tax", id: item.id })}
            >
              <span>{item.label}</span>
              <i aria-hidden="true" />
              <strong>{formatBillions(item.value)}</strong>
            </button>
          ))}
        </div>
        <div className="definition-check">
          <p className="eyebrow">CBC enacted-budget check</p>
          <div>
            <span>Assembly forecast<br /><strong>${cbcChecks.revenue.assemblyPitAndBusiness.toFixed(1)}B</strong></span>
            <i aria-hidden="true">≈</i>
            <span>CBC enacted view<br /><strong>${cbcChecks.revenue.cbcPitAndBusiness.toFixed(1)}B</strong></span>
          </div>
          <p>The combined PIT + business taxes are closely aligned. The sources classify those two taxes differently, so do not compare the individual PIT and business buckets directly.</p>
          <a href={sources.cbc2027.url} target="_blank" rel="noreferrer">See CBC briefing, page 5 ↗</a>
        </div>
      </div>

      <aside className="selection-note" aria-live="polite">
        <p className="eyebrow">Selected source</p>
        <h3>{tax?.label ?? family?.label}</h3>
        <span className="constraint-pill">
          {family?.constraint === "program-restricted" ? "Program-restricted" : tax?.id === "pit" ? "Volatile" : "Mixed flexibility"}
        </span>
        <p>{tax?.note ?? family?.note}</p>
        {tax?.id === "pit" && (
          <p className="margin-note">
            <strong>Top 1.2%</strong> of filers generated 42% of state PIT liability in SFY 2020.
            That concentration amplifies market swings.
          </p>
        )}
        <a href={(tax ? sources.assemblyRevenue : family?.id === "taxes" ? sources.openBudget : sources.osc2027).url} target="_blank" rel="noreferrer">
          Check the primary source ↗
        </a>
      </aside>
    </div>
  );
}
