export type FundKey = "all" | "operating" | "general";
export type Constraint =
  | "generally available"
  | "dedicated"
  | "program-restricted"
  | "temporary"
  | "debt-financed";

export type Source = {
  id: string;
  institution: string;
  title: string;
  published: string;
  url: string;
  note: string;
};

export const sources: Record<string, Source> = {
  osc2027: {
    id: "osc2027",
    institution: "NYS Office of the State Comptroller",
    title: "Report on the Enacted Budget and Financial Plan, SFY 2027",
    published: "July 2026",
    url: "https://www.osc.ny.gov/files/reports/pdf/enacted-budget-and-financial-plan-report-1.pdf",
    note: "Independent state analysis of the June 2026 Division of the Budget Financial Plan.",
  },
  openBudget: {
    id: "openBudget",
    institution: "NYS Division of the Budget",
    title: "OpenBudget — FY 2027 Enacted Budget charts",
    published: "June 2026",
    url: "https://openbudget.ny.gov/overview.html",
    note: "Current Financial Plan estimates and FY 2026 actuals.",
  },
  openBudgetSpending: {
    id: "openBudgetSpending",
    institution: "NYS Division of the Budget",
    title: "State Operating Funds spending by category",
    published: "June 2026",
    url: "https://openbudget.ny.gov/overview/overview-FPCategory.html",
    note: "Cash disbursements in millions of dollars.",
  },
  fy2016: {
    id: "fy2016",
    institution: "NYS Division of the Budget",
    title: "FY 2016 Enacted Budget Financial Plan",
    published: "2015",
    url: "https://www.budget.ny.gov/pubs/archive/fy1516archive/enacted1516/FY16FinPlan.pdf",
    note: "Enacted estimates; the All Funds comparison includes identified extraordinary items.",
  },
  pitRisk: {
    id: "pitRisk",
    institution: "NYS Office of the State Comptroller",
    title: "Financial Condition Report: Implications for the Future",
    published: "2022",
    url: "https://www.osc.ny.gov/reports/finance/2022-fcr/implications-future",
    note: "Top 1.2% of filers generated 42% of PIT liability in SFY 2020.",
  },
  assemblyRevenue: {
    id: "assemblyRevenue",
    institution: "NYS Assembly Ways and Means Committee",
    title: "2026 Economic and Revenue Report",
    published: "February 2026",
    url: "https://www2.nyassembly.gov/Reports/WAM/2026_economic_revenue/2026_report.pdf",
    note: "Pre-enactment legislative forecast used only for the composition of the tax mix.",
  },
  mta: {
    id: "mta",
    institution: "Metropolitan Transportation Authority",
    title: "2026 Preliminary Budget, July Financial Plan 2026–2029",
    published: "July 2025",
    url: "https://www.mta.info/document/180056",
    note: "MTA operating resources, dedicated taxes and subsidies, expenses, and debt service.",
  },
  cbc2027: {
    id: "cbc2027",
    institution: "Citizens Budget Commission",
    title: "NYS & NYC FY 2027 Budget Briefing",
    published: "July 16, 2026",
    url: "https://cbcny.org/sites/default/files/media/files/CBCPRESENTATION_NYS-NYC-FY27-Briefing_07162026.pdf",
    note: "Secondary analytical model used to sanity-check official totals and expose timing, classification, and structural-risk adjustments.",
  },
};

export const fundLenses: Record<FundKey, {
  label: string;
  receipts: number;
  spending: number;
  description: string;
  includes: string[];
  source: keyof typeof sources;
}> = {
  all: {
    label: "All Funds",
    receipts: 269.809,
    spending: 277.02,
    description: "The broadest cash view: state money, federal aid, capital projects and debt service.",
    includes: ["Federal grants", "State operating activity", "Capital projects", "Debt service"],
    source: "osc2027",
  },
  operating: {
    label: "State Operating Funds",
    receipts: 157.685,
    spending: 161.127,
    description: "Recurring state-supported operations, excluding federal aid and capital projects.",
    includes: ["General Fund", "Dedicated state operating funds", "Tax-financed debt service"],
    source: "osc2027",
  },
  general: {
    label: "General Fund",
    receipts: 127.172,
    spending: 128.792,
    description: "The state's central operating account and its most flexible pool of money.",
    includes: ["Most state taxes", "Miscellaneous receipts", "Transfers between funds"],
    source: "osc2027",
  },
};

export const taxMix = [
  { id: "pit", label: "Personal income tax", value: 73.279, constraint: "generally available" as Constraint, note: "The largest tax stream—and the one most exposed to bonuses and capital gains." },
  { id: "business", label: "Business taxes", value: 28.604, constraint: "generally available" as Constraint, note: "Includes the Pass-Through Entity Tax, which complicates year-to-year comparisons." },
  { id: "consumption", label: "Sales, use & excise", value: 24.439, constraint: "mixed" as Constraint, note: "Moves with household spending; some components are dedicated." },
  { id: "other", label: "Other taxes", value: 3.064, constraint: "mixed" as Constraint, note: "Includes estate, real-estate transfer and other smaller sources." },
];

export const revenueFamilies = [
  { id: "taxes", label: "State taxes", share: 82, constraint: "mixed", note: "About 82% of State Operating Funds receipts in the current OpenBudget presentation." },
  { id: "federal", label: "Federal grants", share: 0, constraint: "program-restricted", note: "Excluded from State Operating Funds. In All Funds, federal dollars are tied to eligible programs and rules." },
  { id: "other", label: "Fees & other receipts", share: 18, constraint: "mixed", note: "Fees, licenses, gaming and other receipts; many are dedicated rather than flexible." },
];

export const operatingSpending = [
  { id: "education", label: "Education & arts", share: 27, federalShare: 3, note: "School Aid is the largest component." },
  { id: "health", label: "Health", share: 27, federalShare: 49, note: "The State Operating view excludes the large federal Medicaid share; All Funds looks very different." },
  { id: "higher-ed", label: "Higher education", share: 9, federalShare: 8, note: "SUNY and other higher-education support spans operating and capital budgets." },
  { id: "mental-hygiene", label: "Mental hygiene", share: 8, federalShare: 20, note: "Services for mental health, addiction and developmental disabilities." },
  { id: "social", label: "Social welfare", share: 6, federalShare: 40, note: "Many programs depend on federal eligibility and matching rules." },
  { id: "transport", label: "Transportation", share: 4, federalShare: 12, note: "Dedicated taxes, authority budgets and capital financing limit flexibility." },
  { id: "public-safety", label: "Public safety", share: 4, federalShare: 4, note: "Corrections, courts and related operations." },
  { id: "elected", label: "Elected officials", share: 3, federalShare: 0, note: "Legislature, judiciary and statewide elected offices." },
  { id: "other", label: "All other", share: 12, federalShare: 8, note: "Economic development, environment, local government and other functions." },
];

export const history = {
  inflationMultiplier: 1.39,
  population: { 2016: 19.64, 2027: 19.9 },
  values: {
    all: { 2016: 152.2, 2027: 277.02 },
    operating: { 2016: 94.25, 2027: 161.127 },
    general: { 2016: 72.09, 2027: 128.792 },
  } satisfies Record<FundKey, Record<2016 | 2027, number>>,
  note: "The 2016 All Funds value includes extraordinary federal and settlement-funded items identified by DOB. Inflation and population views are estimates; methodology explains the assumptions.",
};

export const outlook = [
  { year: 2027, receipts: 269.809, spending: 277.02, gap: 0, status: "enacted" },
  { year: 2028, receipts: 264.04, spending: 280.256, gap: 6.4, status: "projected" },
  { year: 2029, receipts: 269.985, spending: 287.709, gap: 10.5, status: "projected" },
  { year: 2030, receipts: 269.67, spending: 288.984, gap: 14.7, status: "projected" },
] as const;

export const federalPressure = [
  {
    id: "essential-plan",
    label: "Essential Plan",
    now: 11.393,
    later: 0.173,
    year: 2030,
    note: "All Funds spending falls almost to zero in the plan by 2030; program design after FY 2028 remains uncertain.",
  },
  {
    id: "medicaid-state",
    label: "State-share Medicaid",
    now: 48.2,
    later: 53.3,
    year: 2030,
    note: "State spending rises as federal policy and enrollment shifts put more pressure on Albany.",
  },
  {
    id: "health-stability",
    label: "Health Stability Fund receipts",
    now: 3.403,
    later: 0.724,
    year: 2030,
    note: "The plan adds $500M annual General Fund transfers in the outyears as assessment receipts fall.",
  },
] as const;

export const mtaSnapshot = {
  dedicatedTaxesAndSubsidies: 11.315,
  expensesWithDebtService: 21.304,
  debtService: 2.95,
  note: "Illustrative 2026 MTA plan values. Dedicated resources and capital lockboxes cannot simply be repurposed for unrelated state needs.",
};

export const cbcChecks = {
  revenue: {
    assemblyPitAndBusiness: 101.883,
    cbcPitAndBusiness: 102.7,
  },
  adjustedSpending: {
    startYear: 2017,
    start: 96,
    endYear: 2027,
    end: 174,
    inflationBenchmark: 133,
    excessOverInflation: 41,
  },
  structuralGap: {
    official: 14.741,
    timingAdjustments: 3.111,
    temporaryTaxSurcharges: 4.896,
  },
  reserves: {
    principal: 15.1,
    typicalRecessionLow: 35,
    typicalRecessionHigh: 50,
    cbcTargetShareOfSof: 22,
  },
  federal: {
    snapAdministration: 0.205,
    snapCostShift: 1.2,
  },
} as const;
