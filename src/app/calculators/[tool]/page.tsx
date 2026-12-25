import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { calcBySlug, calculatorList } from "@/data/calculators";
import { pageMeta, jsonLd, breadcrumbLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Cards";
import Calculator from "@/components/Calculator";
type Props = { params: Promise<{ tool: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tool } = await params; const c = calcBySlug(tool);
  if (!c) return pageMeta("Calculator Not Found", "This calculator does not exist.", `/calculators/${tool}/`, { noindex: true });
  return pageMeta(c.name, `${c.blurb} Formula shown, assumptions stated, rates entered by you.`, `/calculators/${tool}/`);
}
export default async function CalcPage({ params }: Props) {
  const { tool } = await params; const c = calcBySlug(tool);
  if (!c) notFound();
  return (
    <div className="wrap py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Calculators", href: "/calculators/" }, { name: c.name }]} />
      <h1 className="font-display text-4xl md:text-5xl font-bold mt-6">{c.name}</h1>
      <p className="mt-4 text-lg text-[#24344a] leading-relaxed max-w-3xl">{c.blurb}</p>
      <div className="mt-8 rounded-3xl border border-[#e5ddcb] bg-[#f7f2e9] p-6 md:p-8">
        <Calculator slug={c.slug} />
      </div>
      <section className="mt-10 max-w-3xl prose-body">
        <h2>Formula</h2><p>{c.formula}</p>
        <h2>Assumptions and limits</h2>
        <p>Results are estimates from the numbers you enter. They exclude taxes, insurance, fees and lender criteria unless a field asks for them, and they assume payments and rates stay as entered. For legal and tax tools, official bands vary by jurisdiction and change over time: verify current bands with official sources before acting.</p>
      </section>
      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold mb-4">More calculators</h2>
        <div className="flex flex-wrap gap-2">
          {calculatorList.filter((x) => x.slug !== c.slug).map((x) => (
            <Link key={x.slug} href={`/calculators/${x.slug}/`} className="bg-white border border-[#e5ddcb] rounded-full px-4 py-2 text-sm font-semibold hover:border-[#b98a2f]">{x.name}</Link>
          ))}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, { name: "Calculators", path: "/calculators/" }, { name: c.name, path: `/calculators/${c.slug}/` }]))} />
    </div>
  );
}
