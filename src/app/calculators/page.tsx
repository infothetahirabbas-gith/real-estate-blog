import Link from "next/link";
import { calculatorList } from "@/data/calculators";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, SectionHead } from "@/components/Cards";
export const metadata = pageMeta("Real Estate Calculators", "Free working calculators: mortgage payment, affordability, down payment, rental yield, ROI, cap rate, cash flow, buy vs rent and more. Formulas shown, rates entered by you.", "/calculators/");
export default function CalculatorsPage() {
  const groups = [...new Set(calculatorList.map((c) => c.group))];
  return (
    <div className="wrap py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Calculators" }]} />
      <h1 className="font-display text-4xl md:text-5xl font-bold mt-6">Real Estate Calculators</h1>
      <p className="mt-4 text-lg text-[#24344a] leading-relaxed max-w-3xl">Every calculator shows its formula and assumptions, and every rate or band is a value you enter. We assume no current market rate and no official tax band, so results stay honest in every country.</p>
      {groups.map((g) => (
        <section key={g} className="mt-12">
          <SectionHead kicker={g} title={`${g} tools`} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {calculatorList.filter((c) => c.group === g).map((c) => (
              <Link key={c.slug} href={`/calculators/${c.slug}/`} className="card rounded-2xl border border-[#e5ddcb] bg-white p-6 block">
                <p className="text-2xl" aria-hidden="true">∑</p>
                <h3 className="font-display text-xl font-bold mt-2">{c.name}</h3>
                <p className="text-sm text-[#5b6b7a] mt-1.5">{c.blurb}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
      <p className="mt-12 text-sm text-[#5b6b7a] max-w-3xl">Pending verification: official stamp duty, land transfer and property tax calculators with dated government bands for each jurisdiction. Until bands are verified and dated, the stamp duty tool uses bands you enter. Mortgage comparison, overpayment, appreciation and renovation budget tools are next in the build queue.</p>
    </div>
  );
}
