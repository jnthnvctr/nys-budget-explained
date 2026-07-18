# New York State Budget Visual Essay Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Publish a responsive, primary-source-led visual essay that explains New York State's current budget, revenue and spending constraints, decade-long change, federal exposure, and official fiscal outlook.

**Architecture:** Build a single-page React/TypeScript site using the Sites scaffold. Keep verified budget values and source metadata in a typed local data module, keep calculations in pure tested functions, and render the narrative as six semantic chapters with small reusable chart components. Use CSS and HTML for all explanatory graphics so the experience is fast, accessible, and compatible with the hosting runtime.

**Tech Stack:** TypeScript, React, Sites/vinext, CSS, Vitest, React Testing Library where practical, GitHub, Sites hosting.

---

### Task 1: Initialize the site and test harness

**Files:**
- Create through the Sites initializer: `package.json`, `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `.openai/hosting.json`
- Modify: `package.json`
- Create: `vitest.config.ts`

**Step 1: Initialize the Sites project**

Run the Sites initializer once against the repository root and retain the install session until it finishes.

**Step 2: Start the development server**

Run: `npm run dev`

Expected: the starter loads at the exact local URL printed by the server.

**Step 3: Add the unit-test command and Vitest configuration**

Add a `test` script using Vitest and configure the `@` alias to match the site application.

**Step 4: Verify the empty harness**

Run: `npm test -- --run`

Expected: the runner starts successfully and reports no tests or a passing smoke test.

**Step 5: Commit**

```bash
git add package.json package-lock.json vitest.config.ts app .openai
git commit -m "chore: initialize NY budget site"
```

### Task 2: Create the typed budget snapshot and transformations

**Files:**
- Create: `app/data/budget.ts`
- Create: `app/lib/budget.ts`
- Test: `app/lib/budget.test.ts`

**Step 1: Write failing tests for value formatting and transformations**

Cover:

- billions formatting;
- nominal-to-real conversion;
- per-capita conversion;
- percent-change calculation;
- missing values remaining missing rather than becoming zero; and
- projection/scenario series retaining their status labels.

Example:

```ts
expect(toRealDollars(100, 300, 250)).toBeCloseTo(120);
expect(perResident(undefined, 20_000_000)).toBeUndefined();
expect(percentChange(100, 125)).toBe(25);
```

**Step 2: Run the tests and verify failure**

Run: `npm test -- --run app/lib/budget.test.ts`

Expected: FAIL because the transformation module does not exist.

**Step 3: Implement the minimal pure functions**

Implement typed helpers without UI dependencies.

**Step 4: Add the curated primary-source snapshot**

Define typed records for:

- FY 2027 All Funds, State Operating Funds, and General Fund totals;
- major receipt families and fund restrictions;
- major spending categories;
- selected FY 2016 comparison values;
- official out-year receipts, disbursements, gaps, and reserves;
- representative federal program exposure; and
- source metadata containing institution, document, publication date, URL, budget stage, units, and notes.

Every value must be reconciled to the cited official table or labeled as an illustrative calculation.

**Step 5: Run the focused tests**

Run: `npm test -- --run app/lib/budget.test.ts`

Expected: PASS.

**Step 6: Commit**

```bash
git add app/data/budget.ts app/lib/budget.ts app/lib/budget.test.ts
git commit -m "feat: add sourced budget data model"
```

### Task 3: Build the visual essay shell and opening budget lenses

**Files:**
- Replace: `app/page.tsx`
- Modify: `app/layout.tsx`
- Create: `app/components/chapter-nav.tsx`
- Create: `app/components/fund-lens.tsx`
- Test: `app/components/fund-lens.test.tsx`

**Step 1: Write the failing interaction test**

Render `FundLens`, activate each of the All Funds, State Operating Funds, and General Fund buttons, and assert that the displayed total and definition update while `aria-pressed` follows selection.

**Step 2: Run the test and verify failure**

Run: `npm test -- --run app/components/fund-lens.test.tsx`

Expected: FAIL because the component does not exist.

**Step 3: Implement the page shell**

Create:

- a concise masthead and methodology/source entry point;
- an editorial hero with the current budget headline;
- sticky chapter navigation;
- six semantic chapter sections; and
- a restrained footer with update date and project scope.

Update metadata with a site-specific title and description. Remove the starter loading preview and its imports.

**Step 4: Implement the fund lens**

Build an accessible three-state control and a layered proportional visual. Directly label federal funds, dedicated state funds, capital/debt-service funds, and broadly available General Fund resources. Include a plain-language definition and source link for each lens.

**Step 5: Run the component test**

Run: `npm test -- --run app/components/fund-lens.test.tsx`

Expected: PASS.

**Step 6: Commit**

```bash
git add app/page.tsx app/layout.tsx app/components
git commit -m "feat: add visual essay structure and fund lenses"
```

### Task 4: Build revenue, spending, and constrained-dollar chapters

**Files:**
- Create: `app/components/revenue-map.tsx`
- Create: `app/components/spending-map.tsx`
- Create: `app/components/mta-explainer.tsx`
- Test: `app/components/revenue-map.test.tsx`

**Step 1: Write the failing selection test**

Select federal receipts and verify that the explanatory panel identifies the money as program-restricted and shows the affected destinations. Select personal income tax and verify that its volatility note is displayed.

**Step 2: Run the test and verify failure**

Run: `npm test -- --run app/components/revenue-map.test.tsx`

Expected: FAIL because the component does not exist.

**Step 3: Implement the revenue map**

Use proportional horizontal flows or blocks with direct labels. Make each source selectable by mouse, touch, and keyboard. Show source amount, share, restriction status, destinations, and a short interpretation.

**Step 4: Implement the spending map**

Use proportional category rows and distinguish federal-supported, dedicated, and flexible funding with color plus texture or label. Selecting a category reveals funding mix and whether maintenance of effort or matching rules apply.

**Step 5: Implement the MTA explainer**

Use a compact flow from fares/tolls, dedicated taxes and subsidies, federal capital aid, and debt into operating and capital budgets. Explain that lockbox resources and program-specific support are not a general-purpose pool.

**Step 6: Run the interaction test**

Run: `npm test -- --run app/components/revenue-map.test.tsx`

Expected: PASS.

**Step 7: Commit**

```bash
git add app/components/revenue-map.tsx app/components/spending-map.tsx app/components/mta-explainer.tsx app/components/revenue-map.test.tsx
git commit -m "feat: explain constrained revenue and spending flows"
```

### Task 5: Build history, official outlook, and federal backfill views

**Files:**
- Create: `app/components/history-chart.tsx`
- Create: `app/components/outlook-chart.tsx`
- Create: `app/components/federal-bridge.tsx`
- Test: `app/components/history-chart.test.tsx`

**Step 1: Write the failing basis-control test**

Switch among nominal, inflation-adjusted, per-resident, and share views. Assert that the history labels and accessible summary update and that unavailable comparisons remain labeled unavailable.

**Step 2: Run the test and verify failure**

Run: `npm test -- --run app/components/history-chart.test.tsx`

Expected: FAIL because the component does not exist.

**Step 3: Implement the historical comparison**

Render a directly labeled 2016-to-current comparison with the four value bases. Annotate major comparability breaks and label projected versus actual/enacted values.

**Step 4: Implement the official outlook**

Show receipts and disbursements through the official Financial Plan horizon with the annual gap visually between them. Pair the graphic with reserves and a concise evidence-forward interpretation.

**Step 5: Implement the federal backfill bridge**

Show current federal support, the amount at risk in the selected scenario, and the state resources needed to maintain the same service level. State the available policy responses without pretending they are interchangeable.

**Step 6: Run the focused test**

Run: `npm test -- --run app/components/history-chart.test.tsx`

Expected: PASS.

**Step 7: Commit**

```bash
git add app/components/history-chart.tsx app/components/outlook-chart.tsx app/components/federal-bridge.tsx app/components/history-chart.test.tsx
git commit -m "feat: add history and fiscal outlook chapters"
```

### Task 6: Apply the editorial visual system and accessibility details

**Files:**
- Replace: `app/globals.css`
- Modify: `app/page.tsx`
- Modify: `app/layout.tsx`

**Step 1: Add the visual tokens and responsive layout**

Define the paper, ink, state, federal, dedicated, recurring, and risk colors; editorial typography; spacing; fine rules; chart patterns; narrow-screen behavior; and print-friendly basics.

**Step 2: Add interaction and motion states**

Provide visible focus states, hover/pressed states, touch-safe targets, sticky-nav offsets, and reduced-motion behavior.

**Step 3: Add accessible summaries and source treatment**

Every chart receives a nearby takeaway, accessible name or table-equivalent text, and a source/method note. Color encodings also receive text or pattern labels.

**Step 4: Verify tests and production build**

Run: `npm test -- --run`

Expected: all tests pass.

Run: `npm run build`

Expected: production build succeeds.

**Step 5: Commit**

```bash
git add app
git commit -m "style: finish editorial budget experience"
```

### Task 7: Verify sources, publish, and push

**Files:**
- Create: `docs/methodology.md`
- Modify: `README.md`
- Modify if required by hosting: `.openai/hosting.json`

**Step 1: Reconcile and document**

Create a methodology note listing every source, extraction location, calculation, fiscal-year convention, known comparability limitation, and next-step data gap. Update the README with the project's purpose and data policy.

**Step 2: Run final verification**

Run: `npm test -- --run`

Expected: all tests pass.

Run: `npm run build`

Expected: production build succeeds.

Run: `git diff --check`

Expected: no whitespace errors.

**Step 3: Commit the documentation**

```bash
git add docs/methodology.md README.md .openai/hosting.json
git commit -m "docs: add budget methodology and sources"
```

**Step 4: Create and push the public GitHub repository**

Create a public repository named `ny-budget`, add it as `origin`, and push the current branch. If the repository name is unavailable, use `nys-budget-visualized` and record the resulting URL.

**Step 5: Publish with Sites hosting**

Deploy the verified build and capture the public URL.

**Step 6: Confirm both public endpoints**

Open the GitHub repository and published site URLs with non-mutating checks and confirm they respond successfully.
