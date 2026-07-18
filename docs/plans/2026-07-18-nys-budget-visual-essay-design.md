# New York State Budget Visual Essay — Product Design

## Purpose

Build a public, nonpartisan visual essay that helps a general audience understand:

1. how much money New York State receives;
2. where that money comes from and how constrained it is;
3. where the money goes;
4. how revenue and spending have changed over time; and
5. whether the official financial trajectory appears sustainable under the baseline and clearly labeled stress scenarios.

The site should be willing to identify a material fiscal risk when the evidence supports it. It must also show the assumptions behind every conclusion and avoid treating a stress scenario as a forecast.

## Editorial model

The first release is a guided visual narrative with lightweight exploration controls embedded in each chapter. It should feel closer to an illustrated essay than a dashboard: one claim at a time, short text, strong annotations, and charts placed where the reader needs them.

The presentation will draw on Edward Tufte's principles: high information density, direct labeling, minimal chart furniture, small multiples where they improve comparison, and notes close to the values they qualify. Interactions must reveal drivers or definitions rather than provide novelty.

## Story structure

### 1. "$277 billion—but what does that mean?"

Introduce All Funds, State Operating Funds, and the General Fund as three legitimate views of the same system. An animated or interactive layer diagram explains what enters or leaves each view. The reader should understand why no single total answers every question.

### 2. "A dollar comes with instructions"

Map the major revenue families:

- state taxes: personal income, sales and use, business, property-related, and other taxes;
- federal receipts tied to programs such as Medicaid, transportation, education, and nutrition;
- other receipts such as fees, licenses, lottery and gaming proceeds, settlements, reimbursements, and miscellaneous income; and
- borrowing or financing, presented separately from recurring revenue.

Each stream carries a visible constraint label:

- generally available;
- legally dedicated;
- program-restricted;
- matching requirement;
- temporary; or
- debt-financed.

### 3. "Where the money goes"

Connect funding sources to healthcare, education, transportation, public protection, local assistance, agency operations, debt service, and capital projects. Selecting a program reveals its funding mix and the degree to which Albany can redirect the money.

### 4. "The budget within the budget"

Use focused explainers for entities such as the MTA and SUNY. Explain that the state may collect, transfer, or authorize money associated with an entity while the entity also operates a separate financial plan with fares, fees, dedicated taxes, debt, and restricted capital funding.

The MTA is the primary first-release example because it makes the difference between revenue, dedicated revenue, operating support, capital lockboxes, and debt concrete.

### 5. "What changed?"

Compare fiscal year 2016 with the current enacted budget and intervening years. Controls switch among:

- nominal dollars;
- inflation-adjusted dollars;
- dollars per New York resident; and
- share of the relevant budget measure.

The narrative should explain the largest drivers of change and identify one-time items, federal pandemic funding, accounting reclassifications, and other breaks in comparability.

### 6. "What happens next?"

Begin with the Division of the Budget's official Financial Plan. Show projected receipts, disbursements, gaps, reserves, and major spending shares.

Then provide an explicit federal-funding bridge: for each exposed program, show the federal amount at risk and the state-funded replacement needed merely to maintain the current service level. The choices should be stated plainly: replace the money, reduce the program, find an alternative payer, borrow where legally possible, or combine responses.

A later scenario layer will model a sustained 20–25 percent market drawdown and related economic effects. This is a scenario, not a prediction. It should connect market assumptions to capital gains, high-income personal income tax liability, wage and bonus income, reserves, and the projected financial-plan gap without implying false precision.

## Visual language

The site should feel like a serious civic publication rather than a government portal or enterprise dashboard.

- Warm paper background with dark ink typography.
- Restrained New York-inspired palette: deep navy for state-controlled funds, blue for federal funds, ochre for dedicated funds, green for recurring revenue, and vermilion for gaps or exposed funding.
- Serif display type for editorial headlines paired with a highly legible sans serif for labels, controls, and notes.
- Direct labels on charts; legends only where unavoidable.
- Fine rules, compact source notes, and small annotations that remain readable on mobile.
- No stock imagery or decorative illustrations in the initial release. The data itself is the visual material.

## Core interactions

Interactions are shared across chapters so the reader learns one small vocabulary:

- **Lens:** All Funds / State Operating Funds / General Fund.
- **Value basis:** nominal / inflation-adjusted / per resident / share.
- **Year:** a scrubber or discrete year control with keyboard support.
- **Source selection:** selecting a revenue stream highlights every destination it supports.
- **Spending selection:** selecting a program reveals funding mix and restrictions.
- **Baseline/scenario:** a clearly separated switch with assumptions always visible.

The default scroll experience must remain complete without interaction. Tooltips supplement direct labels rather than hide essential facts.

## Data and sourcing

Primary sources are the default:

- New York State Division of the Budget enacted Financial Plans, Financial Plan tables, briefing books, and archives;
- New York State Comptroller reports, cash reports, open data, and accounting guidance;
- MTA adopted budgets and financial plans for the MTA explainer;
- official inflation and population series for real and per-capita comparisons.

Third-party analysis may be used for validation or interpretation but must be cited separately and never silently replace an available primary series.

Every displayed datum should ultimately carry:

- source institution and document;
- publication date;
- fiscal-year definition;
- budget stage (executive, enacted, updated, or actual);
- fund basis;
- units and price basis;
- transformation or calculation; and
- an optional comparability warning.

The prototype may use a curated, checked snapshot of headline values. It must label values honestly and avoid presenting incomplete categories as exhaustive.

## Architecture

The first release is a responsive single-page site with chapter navigation and reusable chart components. Data should live in structured local files with source metadata, not be embedded throughout presentation code. The browser should not fetch or parse government PDFs at runtime.

The initial data pipeline can be manual and reproducible: extract a small set of verified tables, normalize them into a stable schema, and retain extraction notes. Automated PDF extraction can follow once the schema and comparisons are proven.

The architecture should allow a later New York City edition to reuse the visual components and conceptual schema while maintaining a separate source mapping because city and state fund structures differ.

## Error handling and uncertainty

- Missing or non-comparable values should render as unavailable, never zero.
- Estimates, projections, and actuals must use distinct visual treatment.
- Scenario results should show ranges when uncertainty materially exceeds the precision of the model.
- If totals do not reconcile because of transfers, double counting, accounting basis, or rounding, the interface should explain the difference.
- Source links and a methodology panel should be reachable from every chapter.

## Accessibility and responsive behavior

- WCAG 2.1 AA contrast and keyboard operation.
- Every chart includes a concise text takeaway and accessible data table or equivalent description.
- Color is never the only encoding for fund source, status, or risk.
- Touch targets and labels remain usable at narrow mobile widths.
- Motion respects reduced-motion preferences.

## Validation

Before publication:

- reconcile headline values to the cited official tables;
- confirm that fund-basis toggles do not compare incompatible totals;
- test inflation and per-capita transformations independently;
- verify source links, dates, and budget stage;
- check responsive rendering and keyboard interaction; and
- run a production build.

## First-release boundary

The first public version should establish the narrative, conceptual model, visual system, primary-source citation pattern, and representative current/historical/forecast charts. It does not need to ingest every appropriation or provide a fully calibrated recession model.

The market-drawdown model, deeper agency/program drilldowns, automated data ingestion, and New York City adaptation are deliberate follow-on passes.
