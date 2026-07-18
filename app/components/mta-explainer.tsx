import { mtaSnapshot, sources } from "@/app/data/budget";
import { formatBillions } from "@/app/lib/budget";

export function MtaExplainer() {
  return (
    <div className="mta-explainer">
      <div className="mta-flow" aria-label="Simplified MTA operating funding flow">
        <div className="mta-sources">
          <div><span>Riders &amp; drivers</span><strong>Fares + tolls</strong><small>Operating revenue</small></div>
          <div className="mta-highlight"><span>Region + state</span><strong>{formatBillions(mtaSnapshot.dedicatedTaxesAndSubsidies)}</strong><small>Dedicated taxes &amp; subsidies</small></div>
          <div><span>Capital partners</span><strong>Federal + state</strong><small>Project-specific aid</small></div>
        </div>
        <div className="mta-arrow" aria-hidden="true">↓ restricted pathways ↓</div>
        <div className="mta-destinations">
          <div><span>Operating</span><strong>Service</strong><small>Labor, power, maintenance</small></div>
          <div><span>Restricted capital</span><strong>Infrastructure</strong><small>Rolling stock, signals, stations</small></div>
          <div><span>Debt service</span><strong>{formatBillions(mtaSnapshot.debtService)}</strong><small>Principal + interest</small></div>
        </div>
      </div>
      <aside className="mta-note">
        <p className="eyebrow">The important distinction</p>
        <p className="mta-total">{formatBillions(mtaSnapshot.expensesWithDebtService)} <span>2026 expenses with debt service</span></p>
        <p>Dedicated taxes, subsidies and capital aid each enter the plan through a defined channel.</p>
        <p>Money placed in a <strong>capital lockbox</strong> cannot simply be repurposed to run more trains—or to fund an unrelated state program.</p>
        <a href={sources.mta.url} target="_blank" rel="noreferrer">Read the MTA Financial Plan ↗</a>
      </aside>
    </div>
  );
}
