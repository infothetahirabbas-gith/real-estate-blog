import Image from "next/image";
import Link from "next/link";
import { glossary } from "@/data/glossary";
import { pageMeta, jsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Cards";
import Reveal from "@/components/Reveal";
import { brand } from "@/config/brand";
import { sectionImages } from "@/data/images";

export const metadata = pageMeta("Real Estate Glossary", "Plain-language definitions of property terms: amortization, conveyancing, escrow, freehold, leasehold, loan-to-value and more, with examples and country context.", "/glossary/");
export default function GlossaryPage() {
  const letters = [...new Set(glossary.map((g) => g.term[0].toUpperCase()))].sort();
  return (
    <div>
      <section className="relative overflow-hidden bg-[#0d1b2a] text-white">
        <Image src={sectionImages.glossary.src} alt={sectionImages.glossary.alt} fill sizes="100vw" priority className="kenburns object-cover" />
        <span className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a]/95 via-[#0d1b2a]/75 to-[#0d1b2a]/25" aria-hidden="true" />
        <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d1b2a]/90 to-transparent" aria-hidden="true" />
        <div className="wrap relative z-10 py-12 md:py-16">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Glossary" }]} dark />
          <p className="rise mt-8 text-xs font-bold uppercase tracking-[0.25em] text-[#d9b45b]">Plain-language definitions</p>
          <h1 className="rise rise-1 font-display mt-3 text-4xl font-bold leading-tight md:text-6xl">
            Real Estate <span className="shine-text gold-text">Glossary</span>
          </h1>
          <p className="rise rise-2 mt-5 max-w-3xl text-lg leading-relaxed text-[#c8d6e4]">
            Property words, plainly defined, with a worked example and country context for each term. {glossary.length} terms and growing, quality before quantity.
          </p>
          <form action="/search/" className="mt-7 flex max-w-xl rounded-xl bg-white p-1.5 shadow-2xl">
            <label className="sr-only" htmlFor="glossary-search">Search glossary and guides</label>
            <input id="glossary-search" name="q" placeholder="Search a term: escrow, freehold, yield..." className="min-w-0 flex-1 px-3 text-[#0d1b2a] outline-none" />
            <button className="shrink-0 rounded-lg bg-[#0d1b2a] px-5 py-2.5 font-semibold text-white hover:bg-[#13293f]">Search</button>
          </form>
          <nav aria-label="Glossary letters" className="mt-7 flex flex-wrap gap-2">
            {letters.map((l) => (
              <a key={l} href={`#letter-${l}`} className="grid h-10 w-10 place-items-center rounded-lg border border-white/30 bg-white/10 font-bold backdrop-blur transition hover:-translate-y-0.5 hover:border-[#d9b45b] hover:text-[#d9b45b]">
                {l}
              </a>
            ))}
          </nav>
        </div>
      </section>
      <div className="wrap py-12">
        {letters.map((l) => (
          <Reveal key={l} className="mt-12 first:mt-0">
            <section id={`letter-${l}`} className="scroll-mt-28">
              <div className="flex items-center gap-4">
                <h2 className="font-display text-4xl font-bold text-[#b98a2f]">{l}</h2>
                <span className="h-px flex-1 bg-[#e5ddcb]" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#5b6b7a]">
                  {glossary.filter((g) => g.term[0].toUpperCase() === l).length} {glossary.filter((g) => g.term[0].toUpperCase() === l).length === 1 ? "term" : "terms"}
                </span>
              </div>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {glossary
                  .filter((g) => g.term[0].toUpperCase() === l)
                  .map((g) => (
                    <details key={g.slug} className="card card-hover group rounded-3xl border border-[#e5ddcb] bg-white p-6 transition duration-300 hover:border-[#b98a2f] hover:shadow-lg">
                      <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                        <span className="flex items-start justify-between gap-3">
                          <span className="font-display text-2xl font-bold leading-snug group-hover:text-[#b98a2f]">{g.term}</span>
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f7f2e9] font-bold text-[#b98a2f] transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                        </span>
                        <span className="mt-2 block text-sm leading-relaxed text-[#5b6b7a]">{g.definition}</span>
                        <span className="mt-3 block text-xs font-bold uppercase tracking-wider text-[#0f766e]">Tap for example and country context</span>
                      </summary>
                      <div className="mt-4 space-y-3 border-t border-[#e5ddcb] pt-4 text-sm leading-relaxed text-[#24344a]">
                        <p>
                          <strong className="text-[#0d1b2a]">Example: </strong>
                          {g.example}
                        </p>
                        <p>
                          <strong className="text-[#0d1b2a]">Country context: </strong>
                          {g.countryContext}
                        </p>
                        <p>
                          <Link href={`/glossary/${g.slug}/`} className="font-semibold text-[#0f766e] hover:underline">
                            Read the full {g.term} entry →
                          </Link>
                        </p>
                      </div>
                    </details>
                  ))}
              </div>
            </section>
          </Reveal>
        ))}
        <Reveal className="mt-14">
          <div className="rounded-3xl bg-[#0d1b2a] p-6 text-white sm:p-8 md:p-10">
            <h2 className="font-display text-2xl font-bold md:text-3xl">A term missing?</h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-[#c8d6e4]">
              The glossary grows term by term, each with an example and country context. Search the guides for the word in context, or tell the editorial team which term to define next.
            </p>
            <p className="mt-5 flex flex-wrap gap-3">
              <Link href="/search/" className="btn-primary rounded-xl bg-[#b98a2f] px-5 py-3 font-semibold text-white transition hover:bg-[#d9b45b] hover:text-[#0d1b2a]">Search guides</Link>
              <Link href="/contact/" className="btn-ghost rounded-xl border border-white/40 px-5 py-3 font-semibold transition hover:border-[#d9b45b] hover:text-[#d9b45b]">Suggest a term</Link>
            </p>
          </div>
        </Reveal>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "DefinedTermSet", name: `${brand.name} Real Estate Glossary`, url: `${brand.url}/glossary/` })} />
    </div>
  );
}
