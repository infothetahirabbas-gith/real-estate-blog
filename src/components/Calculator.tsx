"use client";
import { useMemo, useState } from "react";
import * as C from "@/lib/calc";
function Field({ label, value, set, step = "any" }: { label: string; value: number; set: (n: number) => void; step?: string }) {
  return (
    <label className="text-sm font-semibold block">{label}
      <input type="number" step={step} value={Number.isFinite(value) ? value : ""} onChange={(e) => set(parseFloat(e.target.value) || 0)}
        className="mt-1 w-full rounded-lg border border-[#e5ddcb] bg-white px-3 py-2.5 font-normal" />
    </label>
  );
}
function Result({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-[#0d1b2a] text-white p-5">
      <p className="text-xs uppercase tracking-widest text-[#a9bccd]">{label}</p>
      <p className="font-display text-3xl font-bold mt-1 text-[#d9b45b]">{value}</p>
    </div>
  );
}
export default function Calculator({ slug }: { slug: string }) {
  const [a, setA] = useState(400000); const [b, setB] = useState(5);
  const [c, setC] = useState(25); const [d, setD] = useState(2000);
  const [e, setE] = useState(6000); const [f, setF] = useState(5); const [g, setG] = useState(1500);
  const out = useMemo(() => {
    switch (slug) {
      case "mortgage-payment": return { fields: [["Loan amount", a, setA], ["Annual interest rate % (your rate)", b, setB], ["Term in years", c, setC]] as const,
        results: [["Monthly payment", C.fmt(C.mortgagePayment(a, b, c))], ["Total interest over term", C.fmt(C.totalInterest(a, b, c))]] as const };
      case "mortgage-affordability": { const r = C.affordability(a, d, c, b, 25); return { fields: [["Monthly income", a, setA], ["Monthly debts", d, setD], ["Housing ratio % of income (your choice)", c, setC], ["Annual interest rate % (your rate)", b, setB]] as const,
        results: [["Monthly housing budget", C.fmt(r.monthlyBudget)], ["Implied maximum loan (25 year term)", C.fmt(r.maxLoan)]] as const }; }
      case "down-payment": { const r = C.downPayment(a, b); return { fields: [["Property price", a, setA], ["Down payment %", b, setB]] as const,
        results: [["Down payment", C.fmt(r.deposit)], ["Loan amount", C.fmt(r.loan)]] as const }; }
      case "rental-yield": { const r = C.rentalYield(a, d, e); return { fields: [["Property price", a, setA], ["Monthly rent", d, setD], ["Annual costs", e, setE]] as const,
        results: [["Gross yield", r.gross.toFixed(2) + "%"], ["Net yield", r.net.toFixed(2) + "%"]] as const }; }
      case "roi": return { fields: [["Cash invested", a, setA], ["Annual cash flow", e, setE], ["Annual appreciation (your estimate)", d, setD]] as const,
        results: [["Return on cash invested", C.roi(a, e, d).toFixed(2) + "%"]] as const };
      case "cap-rate": return { fields: [["Property price", a, setA], ["Annual rent", d * 12, (n: number) => setD(n / 12)], ["Annual expenses", e, setE]] as const,
        results: [["Cap rate", C.capRate(a, d * 12, e).toFixed(2) + "%"], ["Net operating income", C.fmt(d * 12 - e)]] as const };
      case "cash-flow": { const r = C.cashFlow(d, g, e / 12, f); return { fields: [["Monthly rent", d, setD], ["Monthly mortgage payment", g, setG], ["Annual other costs", e, setE], ["Vacancy allowance %", f, setF]] as const,
        results: [["Monthly cash flow", C.fmt(r.monthly)], ["Annual cash flow", C.fmt(r.annual)]] as const }; }
      case "buy-vs-rent": { const r = C.buyVsRent(a, 20, b, c, d, 1); return { fields: [["Property price", a, setA], ["Annual interest rate % (your rate)", b, setB], ["Years compared", c, setC], ["Monthly rent alternative", d, setD]] as const,
        results: [["Monthly mortgage payment (20% deposit, 25 year term)", C.fmt(r.monthlyPayment)], ["Buy cash outlay over period", C.fmt(r.buyCost)], ["Rent cash outlay over period", C.fmt(r.rentCost)]] as const }; }
      case "closing-costs": return { fields: [["Property price", a, setA], ["Closing costs % (your estimate)", b, setB], ["Fixed fees", e, setE]] as const,
        results: [["Estimated closing costs", C.fmt(C.closingCosts(a, b, e))]] as const };
      case "selling-costs": { const r = C.sellingCosts(a, b, e); return { fields: [["Sale price", a, setA], ["Commission % (your agreement)", b, setB], ["Other fixed costs", e, setE]] as const,
        results: [["Commission", C.fmt(r.commission)], ["Net proceeds before loan payoff and tax", C.fmt(r.net)]] as const }; }
      case "stamp-duty": { const tax = C.stampDutyFromBands(a, [{ upTo: 250000, ratePct: 0 }, { upTo: 925000, ratePct: b }, { upTo: Infinity, ratePct: b + 5 }]);
        return { fields: [["Property price", a, setA], ["Middle band rate % (enter your jurisdiction band)", b, setB]] as const,
        results: [["Tax from your entered bands", C.fmt(tax)]] as const }; }
      default: return { fields: [] as const, results: [] as const };
    }
  }, [slug, a, b, c, d, e, f, g]);
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="grid gap-4 content-start">
        {out.fields.map(([label, value, set]) => <Field key={label} label={label} value={value} set={set} />)}
        <p className="text-xs text-[#5b6b7a] leading-relaxed">All rates, percentages and bands are values you enter. This tool assumes no current market rate and no official tax band.</p>
      </div>
      <div className="grid gap-4 content-start" aria-live="polite">
        {out.results.map(([label, value]) => <Result key={label} label={label} value={value} />)}
      </div>
    </div>
  );
}
