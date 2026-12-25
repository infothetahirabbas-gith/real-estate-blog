import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { calcBySlug, calculatorList } from "@/data/calculators";
import { pageMeta, jsonLd, breadcrumbLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Cards";
import Calculator from "@/components/Calculator";
import Reveal from "@/components/Reveal";
import { sectionImages } from "@/data/images";

type Props = { params: Promise<{ tool: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tool } = await params; const c = calcBySlug(tool);
  if (!c) return pageMeta("Calculator Not Found", "This calculator does not exist.", `/calculators/${tool}/`, { noindex: true });
  return pageMeta(c.name, `${c.blurb} Formula shown, assumptions stated, rates entered by you.`, `/calculators/${tool}/`);
}
export default async function CalcPage({ params }: Props) {
  const { tool } = await params; const c = calcBySlug(tool);
  if (!c) notFound();
  const related = calculatorList.filter((x) => x.slug !== c.slug && x.group === c.group);
  const others = calculatorList.filter((x) => x.slug !== c.slug && x.group !== c.group);
  return (
    <div>
      <section className="relative overflow-hidden bg-[#0d1b2a] text-white">
        <Image src={sectionImages.calculators.src} alt={sectionImages.calculators.alt} fill sizes="100vw" priority className="kenburns object-cover" />
        <span className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a]/95 via-[#0d1b2a]/80 to-[#0d1b2a]/30" aria-hidden="true" />
        <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d1b2a]/90 to-transparent" aria-hidden="true" />
        <div className="wrap relative z-10 py-12 md:py-14">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Calculators", href: "/calculators/" }, { name: c.name }]} dark />
          <p className="rise mt-8">
            <span className="chip rounded-full bg-[#b98a2f] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">{c.group} tool</span>
          </p>
          <h1 className="rise rise-1 font-display mt-3 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">{c.name}</h1>
          <p className="rise rise-2 mt-4 max-w-3xl text-lg leading-relaxed text-[#c8d6e4]">{c.blurb}</p>
          <p className="mt-3 text-sm text-[#a9bccd]">Formula shown below. Every rate, percentage and band is a value you enter.</p>
        </div>
      </section>
      <div className="wrap py-12">
        <Reveal>
          <div className="rounded-3xl border border-[#e5ddcb] bg-[#f7f2e9] p-6 shadow-sm md:p-8">
            <Calculator slug={c.slug} />
          </div>
        </Reveal>
        <Reveal className="mt-10">
          <section className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl border border-[#e5ddcb] bg-white p-6 md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b98a2f]">Formula</p>
              <h2 className="font-display mt-1 text-2xl font-bold">How it is calculated</h2>
              <p className="mt-3 leading-relaxed text-[#24344a]">{c.formula}</p>
            </div>
            <div className="rounded-3xl border border-[#e5ddcb] bg-white p-6 md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b98a2f]">Assumptions and limits</p>
              <h2 className="font-display mt-1 text-2xl font-bold">What it leaves out</h2>
              <p className="mt-3 leading-relaxed text-[#24344a]">
                Results are estimates from the numbers you enter. They exclude taxes, insurance, fees and lender criteria unless a field asks for them, and they assume payments and rates stay as entered. For legal and tax tools, official bands vary by jurisdiction and change over time: verify current bands with official sources before acting.
              </p>
            </div>
            <div className="rounded-3xl bg-[#0d1b2a] p-6 text-white md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d9b45b]">Disclaimer</p>
              <h2 className="font-display mt-1 text-2xl font-bold">Educational only</h2>
              <p className="mt-3 leading-relaxed text-[#c8d6e4]">
                This calculator is educational information, not financial, legal or tax advice, and it assumes no current market rate and no official tax band. Confirm figures with qualified local professionals and official sources in your jurisdiction before acting.
              </p>
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                <Link href="/mortgages/" className="text-[#d9b45b] hover:underline">Mortgages hub</Link>
                <Link href="/glossary/" className="text-[#d9b45b] hover:underline">Glossary</Link>
              </p>
            </div>
          </section>
        </Reveal>
        <Reveal className="mt-12">
          <section>
            <h2 className="font-display mb-5 text-2xl font-bold md:text-3xl">More calculators</h2>
            {related.length > 0 && (
              <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((x) => (
                  <Link key={x.slug} href={`/calculators/${x.slug}/`} className="card card-hover group block rounded-2xl border border-[#e5ddcb] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#b98a2f] hover:shadow-lg">
                    <span className="chip rounded-full bg-[#f7f2e9] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#5b6b7a]">{x.group}</span>
                    <span className="font-display mt-3 block text-lg font-bold leading-snug group-hover:text-[#b98a2f]">{x.name}</span>
                    <span className="mt-1 block text-sm text-[#5b6b7a]">{x.blurb}</span>
                  </Link>
                ))}
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              {others.map((x) => (
                <Link key={x.slug} href={`/calculators/${x.slug}/`} className="chip rounded-full border border-[#e5ddcb] bg-white px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-[#b98a2f]">
                  {x.name}
                </Link>
              ))}
              <Link href="/calculators/" className="chip rounded-full bg-[#0d1b2a] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#b98a2f]">
                All calculators
              </Link>
            </div>
          </section>
        </Reveal>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, { name: "Calculators", path: "/calculators/" }, { name: c.name, path: `/calculators/${c.slug}/` }]))} />
    </div>
  );
}
