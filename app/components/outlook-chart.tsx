import { cbcChecks, outlook, sources } from "@/app/data/budget";
import { formatBillions } from "@/app/lib/budget";

export function OutlookChart() {
  const structuralGap = cbcChecks.structuralGap.official + cbcChecks.structuralGap.timingAdjustments;
  const taxExpiryGap = structuralGap + cbcChecks.structuralGap.temporaryTaxSurcharges;

  return (
    <div className="outlook-chart">
      <div className="outlook-summary">
        <div><span>Three-year cumulative gap</span><strong>$31.7B</strong><small>FY 2028–2030</small></div>
        <div><span>Combined reserves</span><strong>$15.1B</strong><small>projected to remain flat</small></div>
      </div>
      <div className="outlook-table" role="img" aria-label="Official All Funds receipts and spending, 2027 through 2030">
        <div className="outlook-header"><span>Year</span><span>Receipts</span><span>Spending</span><span>General Fund gap</span></div>
        {outlook.map((year) => (
          <div className="outlook-row" key={year.year}>
            <span>FY {year.year}<small>{year.status}</small></span>
            <span className="outlook-bar"><i style={{ width: `${(year.receipts / 290) * 100}%` }} />{formatBillions(year.receipts)}</span>
            <span className="outlook-bar outlook-bar--spend"><i style={{ width: `${(year.spending / 290) * 100}%` }} />{formatBillions(year.spending)}</span>
            <strong>{year.gap === 0 ? "Balanced*" : formatBillions(year.gap)}</strong>
          </div>
        ))}
      </div>
      <aside className="cbc-outlook-check">
        <div className="cbc-check-heading">
          <p className="eyebrow">CBC structural check</p>
          <h3>The official gap is the starting point.</h3>
          <p>CBC adds back timing choices that reduce the reported FY 2030 gap, then asks what happens if temporary tax surcharges expire.</p>
        </div>
        <div className="gap-ladder" aria-label="CBC adjustments to the fiscal year 2030 budget gap">
          <div><span>Official Financial Plan gap</span><strong>{formatBillions(cbcChecks.structuralGap.official)}</strong></div>
          <div><span>After prepayments &amp; timing</span><strong>{formatBillions(structuralGap)}</strong></div>
          <div><span>If temporary surcharges expire</span><strong>{formatBillions(taxExpiryGap)}</strong></div>
        </div>
        <div className="reserve-stress">
          <span>Principal reserves</span><strong>{formatBillions(cbcChecks.reserves.principal)}</strong>
          <i aria-hidden="true">vs.</i>
          <span>Typical recession revenue loss</span><strong>$35B–$50B</strong>
        </div>
        <p className="chart-note">CBC’s $35B–$50B estimate is a cumulative three-year revenue loss, not a one-year gap. Its reserve target is 22% of adjusted State Operating Funds. Both are policy benchmarks, not official forecasts.</p>
        <a href={sources.cbc2027.url} target="_blank" rel="noreferrer">Secondary analysis: CBC briefing, pages 9–10 ↗</a>
      </aside>
      <p className="chart-note"><strong>This is the official projection, not a stress scenario.</strong> FY 2027 is balanced using fund balances and other resources; the receipt/spending difference is not the General Fund gap.</p>
      <a className="source-link" href={sources.osc2027.url} target="_blank" rel="noreferrer">Source: NYS Comptroller analysis of DOB Financial Plan ↗</a>
    </div>
  );
}
