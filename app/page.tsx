import { ChapterNav } from "@/app/components/chapter-nav";
import { FundLens } from "@/app/components/fund-lens";
import { FederalBridge } from "@/app/components/federal-bridge";
import { HistoryChart } from "@/app/components/history-chart";
import { MtaExplainer } from "@/app/components/mta-explainer";
import { RevenueMap } from "@/app/components/revenue-map";
import { OutlookChart } from "@/app/components/outlook-chart";
import { SpendingMap } from "@/app/components/spending-map";
import { sources } from "@/app/data/budget";

const chapters = [
  ["size", "The total"],
  ["revenue", "Money in"],
  ["spending", "Money out"],
  ["mta", "Dedicated"],
  ["history", "Since 2016"],
  ["outlook", "What’s next"],
] as const;

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#size">Skip to the budget explanation</a>
      <header className="masthead">
        <a className="wordmark" href="#top" aria-label="New York's Budget, Explained — home">
          NY · FYI
        </a>
        <p>New York’s Budget, Explained</p>
        <a href="#methodology">Sources &amp; methodology</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-kicker">
          <span>State fiscal year 2027</span>
          <span>Enacted plan · updated July 2026</span>
        </div>
        <h1>The New York budget is not one pile of money.</h1>
        <p className="dek">
          It is hundreds of billions of dollars with different owners, rules and expiration dates.
          Here is what Albany brings in, where it goes, and why the next few years get harder.
        </p>
        <div className="hero-ledger" aria-label="FY 2027 All Funds overview">
          <div><span>Money in</span><strong>$269.8B</strong><small>projected receipts</small></div>
          <div className="ledger-mark" aria-hidden="true">→</div>
          <div><span>Money out</span><strong>$277.0B</strong><small>projected spending</small></div>
          <div className="ledger-gap"><span>Difference</span><strong>$7.2B</strong><small>covered by balances &amp; other resources</small></div>
        </div>
        <a className="scroll-cue" href="#size">Start with the total <span>↓</span></a>
      </section>

      <ChapterNav chapters={chapters} />

      <article aria-label="New York State budget visual essay">
        <section className="chapter" id="size">
          <div className="chapter-heading">
            <p className="chapter-number">01 · The total</p>
            <h2>Three answers to “How big is the budget?”</h2>
            <p>
              All three are correct. Each removes a layer of money that Albany has less freedom to redirect.
            </p>
          </div>
          <FundLens />
          <aside className="takeaway">
            <span>Why it matters</span>
            <p>Comparing an All Funds headline in one year with State Operating Funds in another can invent a trend that is not real.</p>
          </aside>
        </section>

        <section className="chapter chapter--tint" id="revenue">
          <div className="chapter-heading">
            <p className="chapter-number">02 · Money in</p>
            <h2>Where the money comes from</h2>
            <p>Taxes provide the flexible core. Federal grants, fees and dedicated assessments arrive with instructions attached.</p>
          </div>
          <RevenueMap />
        </section>

        <section className="chapter" id="spending">
          <div className="chapter-heading">
            <p className="chapter-number">03 · Money out</p>
            <h2>Where the money goes</h2>
            <p>Health and education dominate recurring state spending. But their funding mixes—and their exposure to Washington—are very different.</p>
          </div>
          <SpendingMap />
        </section>

        <section className="chapter chapter--dark" id="mta">
          <div className="chapter-heading">
            <p className="chapter-number">04 · Dedicated money</p>
            <h2>A budget inside the budget</h2>
            <p>The MTA receives state-connected money, but fares, tolls, dedicated taxes, lockboxes and debt each have their own destination.</p>
          </div>
          <MtaExplainer />
        </section>

        <section className="chapter" id="history">
          <div className="chapter-heading">
            <p className="chapter-number">05 · The decade</p>
            <h2>What changed since 2016?</h2>
            <p>Nominal growth is only the first answer. Inflation, population and accounting changes alter what the comparison means.</p>
          </div>
          <HistoryChart />
        </section>

        <section className="chapter chapter--risk" id="outlook">
          <div className="chapter-heading">
            <p className="chapter-number">06 · The outlook</p>
            <h2>What happens next?</h2>
            <p>The official plan projects spending above receipts through 2030. Flat reserves mean less protection as the budget grows.</p>
          </div>
          <OutlookChart />
          <div className="section-break">
            <p className="chapter-number">The federal bridge</p>
            <h3>When Washington pays less, New York does not automatically need less.</h3>
          </div>
          <FederalBridge />
        </section>
      </article>

      <section className="methodology" id="methodology">
        <p className="chapter-number">Sources &amp; methodology</p>
        <h2>Follow the number, not the narrator.</h2>
        <p>
          The primary figures come from New York State’s Division of the Budget and Office of the State Comptroller.
          Estimates, projections and calculated comparisons are labeled separately. This first release is a curated snapshot,
          not a substitute for the Financial Plan tables.
        </p>
        <div className="source-grid">
          {Object.values(sources).map((source) => (
            <a href={source.url} target="_blank" rel="noreferrer" key={source.id}>
              <span>{source.institution}</span>
              <strong>{source.title}</strong>
              <small>{source.published} ↗</small>
            </a>
          ))}
        </div>
      </section>

      <footer>
        <p>NY · FYI</p>
        <p>A public-interest prototype. Facts first; assumptions visible.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
