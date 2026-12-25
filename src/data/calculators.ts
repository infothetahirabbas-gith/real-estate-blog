export interface CalcDef { slug: string; name: string; blurb: string; formula: string; group: string }
export const calculatorList: CalcDef[] = [
  { slug: "mortgage-payment", name: "Mortgage Payment Calculator", blurb: "Monthly principal and interest from loan, rate and term.", formula: "Payment = P x r / (1 - (1 + r)^-n), where r is the monthly rate and n the number of payments.", group: "Mortgage" },
  { slug: "mortgage-affordability", name: "Mortgage Affordability Calculator", blurb: "Loan size implied by income, debts and a housing ratio you choose.", formula: "Monthly budget = income x housing ratio - debts. Loan = budget x (1 - (1 + r)^-n) / r.", group: "Mortgage" },
  { slug: "down-payment", name: "Down Payment Calculator", blurb: "Deposit and loan split for any price and percentage.", formula: "Deposit = price x percentage. Loan = price - deposit.", group: "Mortgage" },
  { slug: "rental-yield", name: "Rental Yield Calculator", blurb: "Gross and net yield from price, rent and annual costs.", formula: "Gross yield = annual rent / price. Net yield = (annual rent - annual costs) / price.", group: "Investment" },
  { slug: "roi", name: "ROI Calculator", blurb: "Return on cash invested, including appreciation you enter.", formula: "ROI = (annual cash flow + appreciation) / cash invested.", group: "Investment" },
  { slug: "cap-rate", name: "Cap Rate Calculator", blurb: "Capitalisation rate from net operating income and price.", formula: "Cap rate = (annual rent - annual expenses) / price.", group: "Investment" },
  { slug: "cash-flow", name: "Cash Flow Calculator", blurb: "Monthly and annual cash flow after vacancy, mortgage and costs.", formula: "Cash flow = rent x (1 - vacancy) - mortgage - costs.", group: "Investment" },
  { slug: "buy-vs-rent", name: "Buy vs Rent Calculator", blurb: "Compare cash outlay of buying against renting over your horizon.", formula: "Buy cost = mortgage payments + running costs over the period. Rent cost = monthly rent x months. Equity built and price change are excluded, so read the notes.", group: "Buyer and Seller" },
  { slug: "closing-costs", name: "Closing Cost Calculator", blurb: "Estimate closing costs as a percentage plus fixed fees you enter.", formula: "Closing costs = price x percentage + fixed fees.", group: "Buyer and Seller" },
  { slug: "selling-costs", name: "Selling Cost Calculator", blurb: "Commission and net proceeds from your sale price.", formula: "Commission = price x commission percentage. Net = price - commission - fixed costs.", group: "Buyer and Seller" },
  { slug: "stamp-duty", name: "Stamp Duty Calculator (Your Bands)", blurb: "Progressive tax from bands you enter, pending verified dated official bands.", formula: "Each slice of the price inside a band is taxed at that band rate, then slices are added.", group: "Tax" },
];
export const calcBySlug = (s: string) => calculatorList.find((c) => c.slug === s);
