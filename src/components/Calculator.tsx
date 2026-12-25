"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import * as C from "@/lib/calc";

function Field({ label, value, set, step = "any" }: { label: string; value: number; set: (n: number) => void; step?: string }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <input
        type="number"
        step={step}
        value={Number.isFinite(value) ? value : ""}
        onChange={(e) => set(parseFloat(e.target.value) || 0)}
        className="mt-1 w-full rounded-xl border border-[#e5ddcb] bg-white px-3 py-2.5 font-normal transition focus:border-[#b98a2f] focus:shadow-[0_0_0_3px_rgba(217,180,91,0.35)] focus:outline-none"
      />
    </label>
  );
}

/**
 * Animates the numeric part of a formatted result (for example "1,234.56" or "5.25%")
 * from its previous value to the new one. Prefix, suffix, decimals and grouping
 * are preserved. Reduced-motion users and first paint get the final value at once.
 */
function AnimatedValue({ value }: { value: string }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef<number | null>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const match = value.match(/-?[\d,]+(?:\.\d+)?/);
    if (!match) {
      setDisplay(value);
      prevRef.current = null;
      return;
    }
    const target = parseFloat(match[0].replace(/,/g, ""));
    const decimals = match[0].includes(".") ? match[0].split(".")[1].length : 0;
    const grouped = match[0].includes(",");
    const prefix = value.slice(0, match.index);
    const suffix = value.slice((match.index ?? 0) + match[0].length);
    const format = (n: number) =>
      prefix +
      n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: grouped }) +
      suffix;

    const from = prevRef.current;
    prevRef.current = target;
    const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (from === null || from === target || reduced || !Number.isFinite(target)) {
      setDisplay(format(target));
      return;
    }
    cancelAnimationFrame(frameRef.current);
    const start = performance.now();
    const duration = 550;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - k, 3);
      setDisplay(format(from + (target - from) * eased));
      if (k < 1) frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [value]);

  return (
    <span>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}

function Result({ label, value }: { label: string; value: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0d1b2a] to-[#0f3a3a] p-5 text-white shadow-lg transition duration-300 hover:-translate-y-0.5">
      <span className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#d9b45b]/15 blur-xl" aria-hidden="true" />
      <p className="relative text-xs uppercase tracking-widest text-[#a9bccd]">{label}</p>
      <p className="font-display relative mt-1 break-words text-3xl font-bold text-[#d9b45b]">
        <AnimatedValue value={value} />
      </p>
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
    <div className="grid gap-8 md:grid-cols-2">
      <div className="grid content-start gap-4">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b98a2f]">Your numbers</p>
        {out.fields.map(([label, value, set]) => (
          <Field key={label} label={label} value={value} set={set} />
        ))}
        <p className="text-xs leading-relaxed text-[#5b6b7a]">All rates, percentages and bands are values you enter. This tool assumes no current market rate and no official tax band.</p>
      </div>
      <div className="grid content-start gap-4" aria-live="polite">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b98a2f]">Result</p>
        {out.results.map(([label, value]) => (
          <Result key={label} label={label} value={value} />
        ))}
        <p className="text-xs leading-relaxed text-[#5b6b7a]">Estimates from the numbers you entered. Check the formula, assumptions and disclaimer below before acting.</p>
      </div>
    </div>
  );
}
