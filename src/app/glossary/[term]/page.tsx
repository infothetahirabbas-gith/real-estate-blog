import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { glossary } from "@/data/glossary";
import { allArticles } from "@/lib/content";
import { pageMeta, jsonLd, breadcrumbLd } from "@/lib/seo";
import { ArticleCard, Breadcrumbs, SectionHead } from "@/components/Cards";
import Reveal from "@/components/Reveal";
import { brand } from "@/config/brand";
import { sectionImages } from "@/data/images";

type Props = { params: Promise<{ term: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { term } = await params; const g = glossary.find((x) => x.slug === term);
  if (!g) return pageMeta("Term Not Found", "This glossary term does not exist.", `/glossary/${term}/`, { noindex: true });
  return pageMeta(`What Is ${g.term}?`, g.definition.slice(0, 155), `/glossary/${term}/`);
}
export default async function TermPage({ params }: Props) {
  const { term } = await params; const g = glossary.find((x) => x.slug === term);
  if (!g) notFound();
  const related = glossary.filter((x) => g.related.includes(x.slug));
  const idx = glossary.findIndex((x) => x.slug === term);
  const prev = glossary[idx - 1];
  const next = glossary[idx + 1];
  const needles = [g.term.toLowerCase(), ...g.slug.split("-").filter((w) => w.length > 3)];
  const relatedArticles = allArticles()
    .filter((a) => needles.some((n) => `${a.title} ${a.excerpt} ${a.subcategory}`.toLowerCase().includes(n)))
    .slice(0, 3);
  return (
    <div>
      <section className="relative overflow-hidden bg-[#0d1b2a] text-white">
        <Image src={sectionImages.glossary.src} alt={sectionImages.glossary.alt} fill sizes="100vw" priority className="kenburns object-cover" />
        <span className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a]/95 via-[#0d1b2a]/80 to-[#0d1b2a]/30" aria-hidden="true" />
        <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d1b2a]/90 to-transparent" aria-hidden="true" />
        <div className="wrap relative z-10 py-12 md:py-14">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Glossary", href: "/glossary/" }, { name: g.term }]} dark />
          <p className="rise mt-8 text-xs font-bold uppercase tracking-[0.25em] text-[#d9b45b]">Glossary term</p>
          <h1 className="rise rise-1 font-display mt-3 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">{g.term}</h1>
          <p className="rise rise-2 mt-5 max-w-3xl border-l-4 border-[#d9b45b] pl-5 text-xl leading-relaxed text-[#e8eef4]">{g.definition}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            <Link href="/glossary/" className="chip rounded-full bg-[#b98a2f] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#d9b45b] hover:text-[#0d1b2a]">
              All {glossary.length} terms
            </Link>
            <Link href={`/search/?q=${encodeURIComponent(g.term)}`} className="chip rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:border-[#d9b45b] hover:text-[#d9b45b]">
              Guides mentioning {g.term}
            </Link>
          </div>
        </div>
      </section>
      <div className="wrap py-12">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-3">
            <section className="rounded-3xl border border-[#e5ddcb] bg-white p-6 md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b98a2f]">01</p>
              <h2 className="font-display mt-1 text-2xl font-bold">How it works</h2>
              <p className="mt-3 leading-relaxed text-[#24344a]">{g.explanation}</p>
            </section>
            <section className="rounded-3xl border border-[#e5ddcb] bg-[#f7f2e9] p-6 md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b98a2f]">02</p>
              <h2 className="font-display mt-1 text-2xl font-bold">Example</h2>
              <p className="mt-3 leading-relaxed text-[#24344a]">{g.example}</p>
            </section>
            <section className="rounded-3xl bg-[#0d1b2a] p-6 text-white md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d9b45b]">03</p>
              <h2 className="font-display mt-1 text-2xl font-bold">Country context</h2>
              <p className="mt-3 leading-relaxed text-[#c8d6e4]">{g.countryContext}</p>
              <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
                <Link href="/usa/" className="text-[#d9b45b] hover:underline">USA</Link>
                <Link href="/uk/" className="text-[#d9b45b] hover:underline">UK</Link>
                <Link href="/canada/" className="text-[#d9b45b] hover:underline">Canada</Link>
                <Link href="/australia/" className="text-[#d9b45b] hover:underline">Australia</Link>
              </p>
            </section>
          </div>
        </Reveal>
        {related.length > 0 && (
          <Reveal className="mt-14">
            <section>
              <SectionHead kicker="Keep reading" title="Related terms" href="/glossary/" linkLabel="Full glossary" />
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {related.map((r) => (
                  <Link key={r.slug} href={`/glossary/${r.slug}/`} className="card card-hover group block h-full rounded-3xl border border-[#e5ddcb] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#b98a2f] hover:shadow-lg">
                    <span className="font-display block text-2xl font-bold group-hover:text-[#b98a2f]">{r.term}</span>
                    <span className="mt-2 line-clamp-3 block text-sm leading-relaxed text-[#5b6b7a]">{r.definition}</span>
                    <span className="mt-4 block text-sm font-semibold text-[#0f766e]">
                      Read term <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </Reveal>
        )}
        {relatedArticles.length > 0 && (
          <Reveal className="mt-14">
            <section>
              <SectionHead kicker="In the guides" title={`Guides that use ${g.term.toLowerCase()}`} href="/resources/" linkLabel="Guide library" />
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedArticles.map((a, i) => (
                  <ArticleCard key={a.slug} a={a} imageIndex={idx + i + 1} />
                ))}
              </div>
            </section>
          </Reveal>
        )}
        <nav aria-label="More glossary terms" className="mt-14 grid gap-4 sm:grid-cols-2">
          {prev ? (
            <Link href={`/glossary/${prev.slug}/`} className="group rounded-2xl border border-[#e5ddcb] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#b98a2f]">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#b98a2f]">← Previous term</span>
              <span className="font-display mt-1 block text-xl font-bold group-hover:text-[#b98a2f]">{prev.term}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/glossary/${next.slug}/`} className="group rounded-2xl border border-[#e5ddcb] bg-white p-5 text-right transition hover:-translate-y-0.5 hover:border-[#b98a2f]">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#b98a2f]">Next term →</span>
              <span className="font-display mt-1 block text-xl font-bold group-hover:text-[#b98a2f]">{next.term}</span>
            </Link>
          )}
        </nav>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "DefinedTerm", name: g.term, description: g.definition, url: `${brand.url}/glossary/${g.slug}/`, inDefinedTermSet: `${brand.url}/glossary/` })} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, { name: "Glossary", path: "/glossary/" }, { name: g.term, path: `/glossary/${g.slug}/` }]))} />
    </div>
  );
}
