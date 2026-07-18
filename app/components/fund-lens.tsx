"use client";

import { useState } from "react";

import { fundLenses, sources, type FundKey } from "@/app/data/budget";
import { formatBillions } from "@/app/lib/budget";

const lensOrder: FundKey[] = ["all", "operating", "general"];

export function FundLens() {
  const [selected, setSelected] = useState<FundKey>("all");
  const lens = fundLenses[selected];
  const source = sources[lens.source];

  return (
    <div className="fund-lens">
      <div className="segmented-control" aria-label="Choose a budget view">
        {lensOrder.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={selected === key}
            onClick={() => setSelected(key)}
          >
            {fundLenses[key].label}
          </button>
        ))}
      </div>

      <div className="lens-stage" aria-live="polite">
        <div className={`lens-rings lens-rings--${selected}`} aria-hidden="true">
          <span className="ring ring--federal">Federal + capital</span>
          <span className="ring ring--dedicated">Dedicated state funds</span>
          <span className="ring ring--general">General Fund</span>
        </div>

        <div className="lens-copy">
          <p className="eyebrow">FY 2027 projected spending</p>
          <p className="hero-number">{formatBillions(lens.spending)}</p>
          <h3>{lens.label}</h3>
          <p>{lens.description}</p>
          <ul className="compact-list">
            {lens.includes.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <a className="source-link" href={source.url} target="_blank" rel="noreferrer">
            Source: {source.institution} ↗
          </a>
        </div>
      </div>
    </div>
  );
}
