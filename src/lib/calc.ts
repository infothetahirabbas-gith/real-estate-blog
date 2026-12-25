// Pure calculator formulas. All rates are user-entered; nothing here assumes a
// current market rate or tax band.
export const mortgagePayment = (principal: number, annualRatePct: number, years: number) => {
  const n = years * 12; const r = annualRatePct / 100 / 12;
  if (principal <= 0 || n <= 0) return 0;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
};
export const totalInterest = (principal: number, annualRatePct: number, years: number) =>
  mortgagePayment(principal, annualRatePct, years) * years * 12 - principal;
export const affordability = (monthlyIncome: number, monthlyDebts: number, housingRatioPct: number, annualRatePct: number, years: number) => {
  const budget = Math.max(0, monthlyIncome * (housingRatioPct / 100) - monthlyDebts);
  const r = annualRatePct / 100 / 12; const n = years * 12;
  const loan = r === 0 ? budget * n : (budget * (1 - Math.pow(1 + r, -n))) / r;
  return { monthlyBudget: budget, maxLoan: Math.max(0, loan) };
};
export const downPayment = (price: number, pct: number) => ({ deposit: price * pct / 100, loan: price * (1 - pct / 100) });
export const rentalYield = (price: number, monthlyRent: number, annualCosts: number) => {
  const gross = price > 0 ? (monthlyRent * 12 / price) * 100 : 0;
  const net = price > 0 ? ((monthlyRent * 12 - annualCosts) / price) * 100 : 0;
  return { gross, net };
};
export const roi = (cashInvested: number, annualCashFlow: number, appreciation: number) =>
  cashInvested > 0 ? ((annualCashFlow + appreciation) / cashInvested) * 100 : 0;
export const capRate = (price: number, annualRent: number, annualExpenses: number) =>
  price > 0 ? ((annualRent - annualExpenses) / price) * 100 : 0;
export const cashFlow = (monthlyRent: number, monthlyMortgage: number, monthlyCosts: number, vacancyPct: number) => {
  const effective = monthlyRent * (1 - vacancyPct / 100);
  return { effectiveRent: effective, monthly: effective - monthlyMortgage - monthlyCosts, annual: (effective - monthlyMortgage - monthlyCosts) * 12 };
};
export const buyVsRent = (price: number, depositPct: number, ratePct: number, years: number, monthlyRent: number, annualCostsPct: number) => {
  const loan = price * (1 - depositPct / 100);
  const pay = mortgagePayment(loan, ratePct, 25);
  const buyCost = pay * 12 * years + price * (annualCostsPct / 100) * years;
  const rentCost = monthlyRent * 12 * years;
  return { monthlyPayment: pay, buyCost, rentCost, difference: rentCost - buyCost };
};
export const closingCosts = (price: number, pct: number, fixed: number) => price * pct / 100 + fixed;
export const sellingCosts = (price: number, commissionPct: number, fixed: number) => ({ commission: price * commissionPct / 100, net: price - price * commissionPct / 100 - fixed });
export const stampDutyFromBands = (price: number, bands: { upTo: number; ratePct: number }[]) => {
  // Bands are user-entered because verified, dated official bands are pending.
  let tax = 0; let prev = 0;
  for (const b of [...bands].sort((a, b2) => a.upTo - b2.upTo)) {
    if (price <= prev) break;
    tax += (Math.min(price, b.upTo) - prev) * b.ratePct / 100;
    prev = b.upTo;
  }
  return tax;
};
export const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });
