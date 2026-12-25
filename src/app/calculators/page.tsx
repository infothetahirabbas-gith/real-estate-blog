import Image from "next/image";
import Link from "next/link";
import { calculatorList } from "@/data/calculators";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, SectionHead } from "@/components/Cards";
import Reveal from "@/components/Reveal";
import { sectionImages } from "@/data/images";

export const metadata = pageMeta("Real Estate Calculators", "Free working calculators: mortgage payment, affordability, down payment, rental yield, ROI, cap rate, cash flow, buy vs rent and more. Formulas shown, rates entered by you.", "/calculators/");
export default function CalculatorsPage() {
  const groups = [...new Set(calculatorList.map((c) => c.group))];
  return (
    <div>
      <section className="relative overflow-hidden bg-[#0d1b2a] text-white">
        <Image src={sectionImages.calculators.src} alt={sectionImages.calculators.alt} fill sizes="100vw" priority className="kenburns object-cover" />
        <span className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a]/95 via-[#0d1b2a]/75 to-[#0d1b2a]/25" aria-hidden="true" />
        <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d1b2a]/90 to-transparent" aria-hidden="true" />
        <div className="wrap relative z-10 py-12 md:py-16">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Calculators" }]} dark />
          <p className="rise mt-8 text-xs font-bold uppercase tracking-[0.25em] text-[#d9b45b]">Interactive tools</p>
          <h1 className="rise rise-1 font-display mt-3 text-4xl font-bold leading-tight md:text-6xl">
            Real Estate <span className="shine-text gold-text">Calculators</span>
          </h1>
          <p className="rise rise-2 mt-5 max-w-3xl text-lg leading-relaxed text-[#c8d6e4]">
            Every calculator shows its formula and assumptions, and every rate or band is a value you enter. We assume no current market rate and no official tax band, so results stay honest in every country.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <span className="chip rounded-full bg-[#b98a2f] px-4 py-2 text-sm font-semibold text-white">{calculatorList.length} working tools</span>
            {groups.map((g) => (
              <a key={g} href={`#group-${g.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="chip rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:border-[#d9b45b] hover:text-[#d9b45b]">
                {g}
              </a>
            ))}
          </div>
        </div>
      </section>
      <div className="wrap py-12">
        {groups.map((g) => (
          <Reveal key={g} className="mt-12 first:mt-0">
            <section id={`group-${g.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="scroll-mt-28">
              <SectionHead kicker={g} title={`${g} tools`} />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {calculatorList
                  .filter((c) => c.group === g)
                  .map((c) => (
                    <Link key={c.slug} href={`/calculators/${c.slug}/`} className="card card-hover group block h-full rounded-3xl border border-[#e5ddcb] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#b98a2f] hover:shadow-xl">
                      <span className="flex items-start justify-between gap-3">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#f7f2e9] text-2xl text-[#b98a2f] transition group-hover:bg-[#b98a2f] group-hover:text-white" aria-hidden="true">∑</span>
                        <span className="chip rounded-full bg-[#f7f2e9] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#5b6b7a]">{c.group}</span>
                      </span>
                      <span className="font-display mt-4 block text-xl font-bold leading-snug group-hover:text-[#b98a2f]">{c.name}</span>
                      <span className="mt-1.5 block text-sm leading-relaxed text-[#5b6b7a]">{c.blurb}</span>
                      <span className="mt-4 block text-sm font-semibold text-[#0f766e]">
                        Open calculator <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </span>
                    </Link>
                  ))}
              </div>
            </section>
          </Reveal>
        ))}
        <Reveal className="mt-14">
          <div className="grid items-stretch gap-6 lg:grid-cols-[1.4fr_1fr]">
            <p className="rounded-3xl border border-[#e5ddcb] bg-[#f7f2e9] p-6 leading-relaxed text-[#24344a] md:p-8">
              Pending verification: official stamp duty, land transfer and property tax calculators with dated government bands for each jurisdiction. Until bands are verified and dated, the stamp duty tool uses bands you enter. Mortgage comparison, overpayment, appreciation and renovation budget tools are next in the build queue.
            </p>
            <div className="rounded-3xl bg-[#0d1b2a] p-6 text-white md:p-8">
              <h2 className="font-display text-2xl font-bold">Read before you run</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#c8d6e4]">The guides explain what each number means, which costs sit outside it, and where jurisdiction changes the answer.</p>
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                <Link href="/mortgages/" className="text-[#d9b45b] hover:underline">Mortgages hub</Link>
                <Link href="/investing/" className="text-[#d9b45b] hover:underline">Investing hub</Link>
                <Link href="/glossary/" className="text-[#d9b45b] hover:underline">Glossary</Link>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
