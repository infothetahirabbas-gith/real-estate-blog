import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { allArticles } from "@/lib/content";
import { categories } from "@/data/taxonomy";
import { countries } from "@/data/countries";
import { glossary } from "@/data/glossary";
import { calculatorList } from "@/data/calculators";
import { pageMeta } from "@/lib/seo";
import { ArticleCard, Breadcrumbs, SectionHead } from "@/components/Cards";
import Reveal from "@/components/Reveal";
import { categoryImages, countryImages, guideImageForIndex, heroImage, sectionImages } from "@/data/images";

export const dynamic = "force-dynamic";
export async function generateMetadata({ searchParams }: { searchParams: Promise<{ q?: string }> }): Promise<Metadata> {
  const { q } = await searchParams;
  return pageMeta(q ? `Search: ${q}` : "Search", "Search guides, categories, countries, glossary terms and calculators.", "/search/", { noindex: true });
}
export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; country?: string }> }) {
  const { q = "", country = "" } = await searchParams;
  const needle = q.trim().toLowerCase();
  const match = (s: string) => !needle || s.toLowerCase().includes(needle);
  const guides = allArticles().filter((a) => match(`${a.title} ${a.excerpt} ${a.subcategory} ${a.country}`) && (!country || a.country === country || a.country === "Global"));
  const cats = categories.filter((c) => match(c.name) || c.subcategories.some((s) => match(s.name)));
  const terms = glossary.filter((g) => match(`${g.term} ${g.definition}`));
  const calcs = calculatorList.filter((c) => match(`${c.name} ${c.blurb}`));
  const places = countries.flatMap((c) => [
    ...(match(c.name) ? [{ name: `${c.name} hub`, href: `/${c.slug}/`, countrySlug: c.slug, note: "Country ecosystem" }] : []),
    ...c.cities.filter((x) => match(x.name)).map((x) => ({ name: `${x.name}, ${c.name}`, href: `/${c.slug}/cities/${x.slug}/`, countrySlug: c.slug, note: "City hub" })),
    ...c.regions.filter((x) => match(x.name)).map((x) => ({ name: `${x.name}, ${c.name}`, href: `/${c.slug}/${c.regionPath}/${x.slug}/`, countrySlug: c.slug, note: "Regional hub" })),
  ]);
  const total = guides.length + cats.length + terms.length + calcs.length + places.length;
  const popular = ["First-time buyers", "Mortgage pre-approval", "Freehold", "Rental yield", "Stamp duty", "Conveyancing"];
  return (
    <div>
      <section className="relative overflow-hidden bg-[#0d1b2a] text-white">
        <Image src={heroImage.src} alt={heroImage.alt} fill sizes="100vw" priority className="kenburns object-cover" />
        <span className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a]/95 via-[#0d1b2a]/80 to-[#0d1b2a]/30" aria-hidden="true" />
        <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d1b2a]/90 to-transparent" aria-hidden="true" />
        <div className="wrap relative z-10 py-12 md:py-14">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Search" }]} dark />
          <h1 className="rise font-display mt-8 text-4xl font-bold leading-tight md:text-5xl">
            Search <span className="shine-text gold-text">the atlas</span>
          </h1>
          <p className="rise rise-1 mt-3 max-w-2xl leading-relaxed text-[#c8d6e4]">
            Guides, topics, places, glossary terms and calculators across the United States, United Kingdom, Canada and Australia. Filter by country to keep jurisdictions separate.
          </p>
          <form action="/search/" className="mt-7 flex max-w-3xl flex-wrap gap-3">
            <label className="sr-only" htmlFor="q">Search query</label>
            <input
              id="q"
              name="q"
              defaultValue={q}
              placeholder="Try: stamp duty, rental yield, conveyancing"
              className="min-h-12 min-w-0 flex-1 basis-full min-[560px]:basis-56 rounded-xl border border-white/20 bg-white px-4 py-3 text-[#0d1b2a] shadow-2xl outline-none focus:border-[#d9b45b]"
            />
            <label className="sr-only" htmlFor="country">Country filter</label>
            <select id="country" name="country" defaultValue={country} className="rounded-xl border border-white/20 bg-white px-3 py-3 text-[#0d1b2a] shadow-2xl">
              <option value="">All countries</option>
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Canada</option>
              <option>Australia</option>
              <option>Global</option>
            </select>
            <button className="btn-primary rounded-xl bg-[#b98a2f] px-6 py-3 font-semibold text-white transition hover:bg-[#d9b45b] hover:text-[#0d1b2a]">Search</button>
          </form>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#a9bccd]">Popular</span>
            {popular.map((p) => (
              <Link key={p} href={`/search/?q=${encodeURIComponent(p)}`} className="chip rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-sm font-semibold backdrop-blur transition hover:border-[#d9b45b] hover:text-[#d9b45b]">
                {p}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="wrap py-12">
        <p className="text-sm font-medium text-[#5b6b7a]" role="status">
          {needle
            ? `${total} ${total === 1 ? "result" : "results"} for "${q}"${country ? ` in ${country} and Global guides` : ""}: ${guides.length} guides, ${cats.length} topics, ${places.length} places, ${terms.length} glossary terms, ${calcs.length} calculators.`
            : "Browse everything below, or search above. Popular: first-time buyers, mortgage pre-approval, freehold, rental yield, stamp duty."}
        </p>
        {needle && total === 0 && (
          <Reveal className="mt-8">
            <div className="grid overflow-hidden rounded-3xl border border-[#e5ddcb] bg-white md:grid-cols-2">
              <div className="relative min-h-56">
                <Image src={guideImageForIndex(7).src} alt={guideImageForIndex(7).alt} fill sizes="(max-width: 768px) 100vw, 560px" loading="lazy" className="object-cover" />
              </div>
              <div className="p-5 min-[480px]:p-8">
                <h2 className="font-display text-2xl font-bold">No results yet</h2>
                <p className="mt-2 leading-relaxed text-[#24344a]">
                  Try a shorter term, check the spelling, or browse the <Link href="/resources/" className="font-semibold text-[#0f766e] hover:underline">guide library</Link>, <Link href="/glossary/" className="font-semibold text-[#0f766e] hover:underline">glossary</Link> and <Link href="/calculators/" className="font-semibold text-[#0f766e] hover:underline">calculators</Link>.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {popular.slice(0, 4).map((p) => (
                    <Link key={p} href={`/search/?q=${encodeURIComponent(p)}`} className="chip rounded-full border border-[#e5ddcb] bg-[#f7f2e9] px-4 py-2 text-sm font-semibold transition hover:border-[#b98a2f]">
                      {p}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        )}
        {places.length > 0 && needle && (
          <Reveal className="mt-12">
            <section>
              <SectionHead kicker={`${places.length} ${places.length === 1 ? "place" : "places"}`} title="Places" />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {places.map((p) => {
                  const img = countryImages[p.countrySlug] ?? heroImage;
                  return (
                    <Link key={p.href} href={p.href} className="card card-hover group flex items-center gap-4 rounded-2xl border border-[#e5ddcb] bg-white p-3 transition duration-300 hover:-translate-y-0.5 hover:border-[#b98a2f] hover:shadow-lg">
                      <span className="relative block aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-xl">
                        <Image src={img.src} alt={img.alt} fill sizes="96px" loading="lazy" className="img-zoom object-cover transition-transform duration-700 group-hover:scale-105" />
                      </span>
                      <span className="min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#b98a2f]">{p.note}</span>
                        <span className="font-display block text-lg font-bold leading-snug group-hover:text-[#b98a2f]">{p.name}</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          </Reveal>
        )}
        {cats.length > 0 && needle && (
          <Reveal className="mt-12">
            <section>
              <SectionHead kicker={`${cats.length} ${cats.length === 1 ? "topic" : "topics"}`} title="Topics" href="/sitemap/" linkLabel="All topics" />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cats.map((c) => {
                  const img = categoryImages[c.slug] ?? heroImage;
                  return (
                    <Link key={c.slug} href={`/${c.slug}/`} className="card card-hover group flex items-center gap-4 rounded-2xl border border-[#e5ddcb] bg-white p-3 transition duration-300 hover:-translate-y-0.5 hover:border-[#b98a2f] hover:shadow-lg">
                      <span className="relative block aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-xl">
                        <Image src={img.src} alt={img.alt} fill sizes="96px" loading="lazy" className="img-zoom object-cover transition-transform duration-700 group-hover:scale-105" />
                      </span>
                      <span className="min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#b98a2f]">{c.subcategories.length} subtopics</span>
                        <span className="font-display block text-lg font-bold leading-snug group-hover:text-[#b98a2f]">{c.name}</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          </Reveal>
        )}
        {(terms.length > 0 || calcs.length > 0) && needle && (
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            {terms.length > 0 && (
              <Reveal>
                <section>
                  <SectionHead kicker={`${terms.length} ${terms.length === 1 ? "term" : "terms"}`} title="Glossary" href="/glossary/" linkLabel="Full glossary" />
                  <div className="grid gap-3">
                    {terms.map((g) => (
                      <Link key={g.slug} href={`/glossary/${g.slug}/`} className="group flex items-center gap-4 rounded-2xl border border-[#e5ddcb] bg-white p-3 transition duration-300 hover:-translate-y-0.5 hover:border-[#b98a2f]">
                        <span className="relative block aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-xl">
                          <Image src={sectionImages.glossary.src} alt={sectionImages.glossary.alt} fill sizes="80px" loading="lazy" className="img-zoom object-cover transition-transform duration-700 group-hover:scale-105" />
                        </span>
                        <span className="min-w-0">
                          <span className="font-display block text-lg font-bold group-hover:text-[#b98a2f]">{g.term}</span>
                          <span className="line-clamp-2 block text-sm text-[#5b6b7a]">{g.definition}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              </Reveal>
            )}
            {calcs.length > 0 && (
              <Reveal>
                <section>
                  <SectionHead kicker={`${calcs.length} ${calcs.length === 1 ? "tool" : "tools"}`} title="Calculators" href="/calculators/" linkLabel="All calculators" />
                  <div className="grid gap-3">
                    {calcs.map((c) => (
                      <Link key={c.slug} href={`/calculators/${c.slug}/`} className="group flex items-center gap-4 rounded-2xl border border-[#e5ddcb] bg-white p-3 transition duration-300 hover:-translate-y-0.5 hover:border-[#b98a2f]">
                        <span className="relative block aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-xl">
                          <Image src={sectionImages.calculators.src} alt={sectionImages.calculators.alt} fill sizes="80px" loading="lazy" className="img-zoom object-cover transition-transform duration-700 group-hover:scale-105" />
                        </span>
                        <span className="min-w-0">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#b98a2f]">{c.group}</span>
                          <span className="font-display block text-lg font-bold leading-snug group-hover:text-[#b98a2f]">{c.name}</span>
                          <span className="line-clamp-1 block text-sm text-[#5b6b7a]">{c.blurb}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              </Reveal>
            )}
          </div>
        )}
        <Reveal className="mt-14">
          <section>
            <SectionHead
              kicker={needle ? `${guides.length} ${guides.length === 1 ? "guide" : "guides"}` : "Guide library"}
              title={needle ? "Guides" : "All guides"}
              href="/resources/"
              linkLabel="Guide library"
            />
            {guides.length ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {guides.map((a, i) => (
                  <ArticleCard key={a.slug} a={a} imageIndex={i} />
                ))}
              </div>
            ) : (
              <p className="rounded-2xl border border-[#e5ddcb] bg-[#f7f2e9] p-6 text-[#24344a]">
                No guides match that search{country ? ` for ${country}` : ""}. Try a shorter term or clear the country filter.
              </p>
            )}
          </section>
        </Reveal>
      </div>
    </div>
  );
}
