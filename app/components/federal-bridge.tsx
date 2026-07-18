import { federalPressure, sources } from "@/app/data/budget";
import { formatBillions } from "@/app/lib/budget";

export function FederalBridge() {
  return (
    <div className="federal-bridge">
      <div className="bridge-intro">
        <p className="eyebrow">Federal support does not simply vanish</p>
        <h3>A cut becomes a choice.</h3>
        <div className="choice-paths">
          <span>Replace it with state money</span>
          <span>Reduce eligibility or services</span>
          <span>Shift costs to localities or providers</span>
        </div>
      </div>
      <div className="pressure-list">
        {federalPressure.map((item) => (
          <article key={item.id}>
            <div className="pressure-label"><span>{item.label}</span><small>FY 2027 → FY {item.year}</small></div>
            <div className="pressure-values"><strong>{formatBillions(item.now)}</strong><i>→</i><strong>{formatBillions(item.later)}</strong></div>
            <p>{item.note}</p>
          </article>
        ))}
      </div>
      <p className="chart-note">These rows measure different things and should not be added together. They show where federal policy changes or expiring financing create pressure in the official plan.</p>
      <a className="source-link" href={sources.osc2027.url} target="_blank" rel="noreferrer">Trace the healthcare figures ↗</a>
    </div>
  );
}
