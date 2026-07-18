"use client";

import { useState } from "react";

import { operatingSpending, sources } from "@/app/data/budget";

export function SpendingMap() {
  const [selectedId, setSelectedId] = useState("health");
  const selected = operatingSpending.find((item) => item.id === selectedId) ?? operatingSpending[0];

  return (
    <div className="spending-map">
      <div className="spending-chart">
        <div className="chart-title">
          <span>State Operating Funds · by function</span>
          <small>FY 2027 projected · select a row</small>
        </div>
        {operatingSpending.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-label={`${item.label}, ${item.share}%`}
            aria-pressed={selectedId === item.id}
            onClick={() => setSelectedId(item.id)}
          >
            <span>{item.label}</span>
            <i style={{ "--width": `${item.share}%` } as React.CSSProperties} aria-hidden="true" />
            <strong>{item.share}%</strong>
          </button>
        ))}
      </div>

      <aside className="selection-note selection-note--spend" aria-live="polite">
        <p className="eyebrow">{selected.label}</p>
        <p className="big-share">{selected.share}%</p>
        <p>{selected.note}</p>
        <div className="funding-meter" aria-label={`Illustrative federal-supported exposure: ${selected.federalShare}%`}>
          <span>Illustrative federal-supported exposure</span>
          <div><i style={{ width: `${selected.federalShare}%` }} /></div>
          <strong>{selected.federalShare}%</strong>
        </div>
        <p className="margin-note">This is an exposure indicator, not a dollar-for-dollar funding allocation. Program rules differ.</p>
        <a href={sources.openBudget.url} target="_blank" rel="noreferrer">Explore the state table ↗</a>
      </aside>
    </div>
  );
}
