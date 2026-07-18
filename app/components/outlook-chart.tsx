import { outlook, sources } from "@/app/data/budget";
import { formatBillions } from "@/app/lib/budget";

export function OutlookChart() {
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
      <p className="chart-note"><strong>This is the official projection, not a stress scenario.</strong> FY 2027 is balanced using fund balances and other resources; the receipt/spending difference is not the General Fund gap.</p>
      <a className="source-link" href={sources.osc2027.url} target="_blank" rel="noreferrer">Source: NYS Comptroller analysis of DOB Financial Plan ↗</a>
    </div>
  );
}
