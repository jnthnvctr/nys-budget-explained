# NY · FYI — New York's Budget, Explained

A public, nonpartisan visual essay about where New York State's money comes from, where it goes, how the budget has changed, and what the official financial outlook implies.

The project is built for a general audience. It uses primary New York State sources wherever possible, keeps estimates and projections visibly distinct, and treats outside analysis as a cross-check rather than a silent substitute for official data.

## Current scope

The first release covers:

- All Funds, State Operating Funds, and General Fund definitions;
- the structure and constraints of state revenue;
- major State Operating Funds spending functions;
- the MTA as an example of dedicated and lockboxed resources;
- a 2016-to-2027 comparison with nominal, inflation-adjusted, per-resident, and index views;
- the official Financial Plan outlook through SFY 2030; and
- selected federal funding pressures in healthcare.

The market-drawdown scenario, deeper agency and program drilldowns, automated ingestion, and a New York City edition are planned follow-on work.

## Data policy

Every published number should identify its institution, document, date, fiscal-year basis, status, units, and transformation. Known caveats and non-comparable series are documented in [docs/methodology.md](docs/methodology.md).

## Local development

Requires Node.js 22.13 or later.

```bash
npm install
npm run dev
npm test
```

`npm test` runs calculation and interaction tests, creates a production build, and verifies the server-rendered essay.
