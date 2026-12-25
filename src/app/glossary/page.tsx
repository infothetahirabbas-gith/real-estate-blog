import Link from "next/link";
import { glossary } from "@/data/glossary";
import { pageMeta, jsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Cards";
import { brand } from "@/config/brand";
export const metadata = pageMeta("Real Estate Glossary", "Plain-language definitions of property terms: amortization, conveyancing, escrow, freehold, leasehold, loan-to-value and more, with examples and country context.", "/glossary/");
export default function GlossaryPage() {
  const letters = [...new Set(glossary.map((g) => g.term[0].toUpperCase()))].sort();
  return (
    <div className="wrap py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Glossary" }]} />
      <h1 className="font-display text-4xl md:text-5xl font-bold mt-6">Real Estate Glossary</h1>
      <p className="mt-4 text-lg text-[#24344a] leading-relaxed max-w-3xl">Property words, plainly defined, with a worked example and country context for each term. {glossary.length} terms and growing, quality before quantity.</p>
      <nav aria-label="Glossary letters" className="flex flex-wrap gap-2 mt-7">
        {letters.map((l) => <a key={l} href={`#letter-${l}`} className="w-10 h-10 grid place-items-center rounded-lg border border-[#e5ddcb] bg-white font-bold hover:border-[#b98a2f]">{l}</a>)}
      </nav>
      {letters.map((l) => (
        <section key={l} id={`letter-${l}`} className="mt-10">
          <h2 className="font-display text-3xl font-bold text-[#b98a2f]">{l}</h2>
          <div className="grid md:grid-cols-2 gap-5 mt-4">
            {glossary.filter((g) => g.term[0].toUpperCase() === l).map((g) => (
              <Link key={g.slug} href={`/glossary/${g.slug}/`} className="card rounded-2xl border border-[#e5ddcb] bg-white p-6 block">
                <h3 className="font-display text-2xl font-bold">{g.term}</h3>
                <p className="text-sm text-[#5b6b7a] mt-2 leading-relaxed">{g.definition}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "DefinedTermSet", name: `${brand.name} Real Estate Glossary`, url: `${brand.url}/glossary/` })} />
    </div>
  );
}
