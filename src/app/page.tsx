import Link from "next/link";
import { brand } from "@/config/brand";
import { categories } from "@/data/taxonomy";
import { countries } from "@/data/countries";
import { glossary } from "@/data/glossary";
import { allArticles, byCategory } from "@/lib/content";
import { pageMeta, jsonLd } from "@/lib/seo";
import { ArticleCard, SectionHead, Thumb } from "@/components/Cards";
import Reveal from "@/components/Reveal";
import Skyline from "@/components/Skyline";
import Counter from "@/components/Counter";
import NewsletterForm from "@/components/NewsletterForm";
import { calculatorList } from "@/data/calculators";

export const metadata = pageMeta("Global Real Estate Knowledge for Buyers, Sellers, Renters and Investors", brand.description, "/");
export const dynamic = "force-dynamic";

function GuideRow({ kicker, title, slug }: { kicker: string; title: string; slug: string }) {
  const items = byCategory(slug).slice(0, 3);
  const cat = categories.find((c) => c.slug === slug);
  return (
    <section className="wrap py-12">
      <Reveal>
        <SectionHead kicker={kicker} title={title} href={`/${slug}/`} linkLabel={`All ${cat?.name || title}`} />
        {items.length ? (
          <div className="grid md:grid-cols-3 gap-6">{items.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
        ) : (
          <div className="rounded-2xl border border-[#e5ddcb] bg-[#f7f2e9] p-6 flex flex-wrap gap-2">
            {cat?.subcategories.slice(0, 8).map((s) => (
              <Link key={s.slug} href={`/${slug}/${s.slug}/`} className="bg-white border border-[#e5ddcb] rounded-full px-4 py-2 text-sm font-semibold hover:border-[#b98a2f]">{s.name}</Link>
            ))}
          </div>
        )}
      </Reveal>
    </section>
  );
}

export default function HomePage() {
  const all = allArticles();
  const featured = all.filter((a) => a.featured);
  const hero = featured[0] || all[0];
  const subTotal = categories.reduce((n, c) => n + c.subcategories.length, 0);
  const trending = ["First-time buyers", "Mortgage pre-approval", "Freehold vs leasehold", "Rental yield", "Stamp duty", "Buy-to-let", "Conveyancing", "Loan-to-value", "Negative gearing", "Land transfer tax"];
  return (
    <>
      {/* 1-3 Announcement (header) + hero with featured story */}
      <section className="hero-bg text-white relative overflow-hidden">
        <div className="wrap pt-14 pb-0 grid lg:grid-cols-[1.15fr_1fr] gap-10 items-center relative z-10">
          <div>
            <p className="rise text-xs font-bold uppercase tracking-[0.25em] text-[#d9b45b]">USA · UK · Canada · Australia</p>
            <h1 className="rise rise-1 font-display text-4xl md:text-6xl font-bold leading-[1.05] mt-4">
              Real estate, explained like it <span className="gold-text">actually works.</span>
            </h1>
            <p className="rise rise-2 mt-5 text-lg text-[#c8d6e4] leading-relaxed max-w-xl">
              Buying, selling, renting, investing and mortgages across four countries, with every legal and tax rule labelled by jurisdiction and every number sourced or shown as a worked example.
            </p>
            <div className="rise rise-3 mt-7 flex flex-wrap gap-3">
              <Link href="/buying/" className="bg-[#b98a2f] hover:bg-[#d9b45b] hover:text-[#0d1b2a] font-semibold px-6 py-3 rounded-xl transition-colors">Start with buying guides</Link>
              <Link href="/calculators/" className="border border-white/40 hover:border-[#d9b45b] hover:text-[#d9b45b] font-semibold px-6 py-3 rounded-xl transition-colors">Try the calculators</Link>
            </div>
            <form action="/search/" className="mt-7 flex max-w-xl rounded-xl overflow-hidden bg-white p-1.5 shadow-2xl">
              <label className="sr-only" htmlFor="hero-search">Search guides</label>
              <input id="hero-search" name="q" placeholder="Search: stamp duty, rental yield, conveyancing..." className="flex-1 px-3 text-[#0d1b2a] outline-none min-w-0" />
              <button className="bg-[#0d1b2a] text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-[#13293f]">Search</button>
            </form>
          </div>
          {hero && (
            <article className="floaty rounded-3xl overflow-hidden bg-white text-[#0d1b2a] shadow-2xl mb-10 lg:mb-16">
              <Link href={`/guides/${hero.slug}/`}><Thumb color="#b98a2f" label="Featured guide" tall /></Link>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#b98a2f]">{hero.country} · {hero.readingMinutes} min read</p>
                <h2 className="font-display text-2xl font-bold mt-2 leading-snug"><Link href={`/guides/${hero.slug}/`} className="hover:text-[#b98a2f]">{hero.title}</Link></h2>
                <p className="text-sm text-[#5b6b7a] mt-2 leading-relaxed">{hero.excerpt}</p>
              </div>
            </article>
          )}
        </div>
        <Skyline className="w-full h-28 md:h-36 block" />
        <div className="wrap grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-t border-white/10">
          <Counter value={categories.length} label="Topic hubs" />
          <Counter value={subTotal} label="Subtopics mapped" />
          <Counter value={countries.length} label="Country ecosystems" />
          <Counter value={calculatorList.length} label="Working calculators" />
        </div>
      </section>

      {/* 4 Trending topics ticker */}
      <section aria-label="Trending topics" className="ticker bg-[#f7f2e9] border-b border-[#e5ddcb] overflow-hidden py-3">
        <div className="ticker-track px-4">
          {[...trending, ...trending].map((t, i) => (
            <Link key={i} href={`/search/?q=${encodeURIComponent(t)}`} className="text-sm font-semibold whitespace-nowrap hover:text-[#b98a2f]">
              <span className="text-[#b98a2f] mr-2">◆</span>{t}
            </Link>
          ))}
        </div>
      </section>

      {/* 5 Featured articles */}
      <section className="wrap py-14">
        <Reveal>
          <SectionHead kicker="Editors picks" title="Featured guides" href="/resources/" linkLabel="All guides" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(featured.length ? featured : all).slice(1, 7).map((a) => <ArticleCard key={a.slug} a={a} />)}
          </div>
        </Reveal>
      </section>

      {/* 6 Country exploration */}
      <section className="bg-[#0d1b2a] text-white py-14">
        <div className="wrap">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9b45b]">Four country ecosystems</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-1 mb-8">Explore by country</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {countries.map((c, i) => (
                <Link key={c.slug} href={`/${c.slug}/`} className="card group rounded-2xl border border-white/15 bg-white/5 p-6 block" style={{ transitionDelay: `${i * 40}ms` }}>
                  <p className="font-display text-5xl font-bold text-white/15 group-hover:text-[#d9b45b]/40 transition-colors">{c.short}</p>
                  <h3 className="font-display text-2xl font-bold mt-2">{c.name}</h3>
                  <p className="text-sm text-[#a9bccd] mt-2 leading-relaxed">{c.keyTopics.slice(0, 3).join(" · ")}</p>
                  <p className="text-sm font-semibold text-[#d9b45b] mt-4">{c.regions.length} {c.regionLabel.toLowerCase()} · {c.cities.length} city hubs →</p>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7 Explore by category */}
      <section className="wrap py-14">
        <Reveal>
          <SectionHead kicker="Complete taxonomy" title="Explore by category" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((c) => (
              <Link key={c.slug} href={`/${c.slug}/`} className="card rounded-2xl border border-[#e5ddcb] bg-white p-5 block">
                <span className="block w-10 h-1.5 rounded-full mb-3" style={{ background: c.color }} />
                <h3 className="font-display text-lg font-bold leading-snug">{c.name}</h3>
                <p className="text-xs text-[#5b6b7a] mt-1.5">{c.subcategories.length} subtopics</p>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 8 Latest news + 9-16 category guide rows */}
      <GuideRow kicker="Latest property news" title="News, with context" slug="news" />
      <GuideRow kicker="Buying property guides" title="Buy with a plan" slug="buying" />
      <GuideRow kicker="Selling property guides" title="Sell for net proceeds" slug="selling" />
      <GuideRow kicker="Real estate investment" title="Invest by arithmetic" slug="investing" />
      <GuideRow kicker="Mortgages and financing" title="Borrow with eyes open" slug="mortgages" />
      <GuideRow kicker="Property market insights" title="Read the data properly" slug="market-insights" />
      <GuideRow kicker="Commercial real estate" title="Beyond residential" slug="commercial-real-estate" />
      <GuideRow kicker="Property management" title="Manage like a system" slug="property-management" />
      <GuideRow kicker="Home improvement and architecture" title="Improve and design" slug="home-improvement" />

      {/* 17 Ultimate guides */}
      <section className="wrap py-12">
        <Reveal>
          <div className="rounded-3xl hero-bg text-white p-8 md:p-12 grid lg:grid-cols-2 gap-8 items-center overflow-hidden relative">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9b45b]">Ultimate guides</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">Start-to-finish playbooks, not listicles</h2>
              <p className="text-[#c8d6e4] mt-3 leading-relaxed">Our longest guides walk a whole journey in order: first purchase, first rental property, first sale. Each ends with a checklist you can actually use.</p>
              <Link href="/resources/" className="inline-block mt-6 bg-[#b98a2f] hover:bg-[#d9b45b] hover:text-[#0d1b2a] font-semibold px-6 py-3 rounded-xl transition-colors">Browse all guides</Link>
            </div>
            <ul className="space-y-3">
              {all.slice(0, 4).map((a) => (
                <li key={a.slug}><Link href={`/guides/${a.slug}/`} className="block rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 px-5 py-4 font-semibold transition-colors">{a.title} <span className="text-[#d9b45b]">→</span></Link></li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* 18 Calculators */}
      <section className="wrap py-12">
        <Reveal>
          <SectionHead kicker="Interactive tools" title="Real estate calculators" href="/calculators/" linkLabel="All calculators" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {calculatorList.slice(0, 8).map((c) => (
              <Link key={c.slug} href={`/calculators/${c.slug}/`} className="card rounded-2xl border border-[#e5ddcb] bg-white p-5 block">
                <p className="text-2xl" aria-hidden="true">∑</p>
                <h3 className="font-display text-lg font-bold mt-2 leading-snug">{c.name}</h3>
                <p className="text-sm text-[#5b6b7a] mt-1">{c.blurb}</p>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 19 Research + 20 Glossary */}
      <section className="wrap py-12 grid lg:grid-cols-2 gap-10">
        <Reveal>
          <SectionHead kicker="Latest market research" title="Research with receipts" href="/research/" linkLabel="Research hub" />
          <div className="rounded-2xl border border-[#e5ddcb] bg-[#f7f2e9] p-6">
            <p className="leading-relaxed text-[#24344a]">Every research piece here states its question, methodology, data source, collection date, geography and limitations. We publish no figure we cannot source, and no forecast dressed up as a fact.</p>
            <Link href="/research/" className="inline-block mt-4 font-semibold text-[#0f766e] hover:underline">How our research works →</Link>
          </div>
        </Reveal>
        <Reveal>
          <SectionHead kicker="Popular glossary terms" title="Property words, plainly defined" href="/glossary/" linkLabel="Full glossary" />
          <div className="flex flex-wrap gap-2">
            {glossary.map((g) => (
              <Link key={g.slug} href={`/glossary/${g.slug}/`} className="bg-white border border-[#e5ddcb] rounded-full px-4 py-2 text-sm font-semibold hover:border-[#b98a2f] hover:-translate-y-0.5 transition-transform">{g.term}</Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 21 Expert contributors + 22 Most read */}
      <section className="wrap py-12 grid lg:grid-cols-2 gap-10">
        <Reveal>
          <SectionHead kicker="Expert contributors" title="Transparent authorship" href="/authors/" linkLabel="Authors and standards" />
          <p className="text-[#24344a] leading-relaxed">Guides carry a transparent editorial byline. We do not invent author credentials or expert endorsements: contributor profiles appear only with verified experience, and legal, tax and mortgage content is labelled educational with official sources cited.</p>
        </Reveal>
        <Reveal>
          <SectionHead kicker="Most read" title="Reader favourites" href="/resources/" />
          <ol className="space-y-3">
            {all.slice(0, 5).map((a, i) => (
              <li key={a.slug} className="flex gap-4 items-baseline border-b border-[#e5ddcb] pb-3">
                <span className="font-display text-3xl font-bold text-[#d9b45b]">{i + 1}</span>
                <Link href={`/guides/${a.slug}/`} className="font-semibold hover:text-[#b98a2f]">{a.title}</Link>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* 23 Newsletter + 24 Final CTA (25 footer is global) */}
      <section className="wrap py-12">
        <Reveal>
          <div className="rounded-3xl bg-[#f7f2e9] border border-[#e5ddcb] p-8 md:p-12 grid lg:grid-cols-2 gap-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b98a2f]">Weekly briefing</p>
              <h2 className="font-display text-3xl font-bold mt-2">One email. Your country. No hype.</h2>
              <p className="text-[#5b6b7a] mt-3 leading-relaxed">Choose a country edition and topics. Consent-based, unsubscribe in one click, and we never sell subscriber data.</p>
            </div>
            <NewsletterForm />
          </div>
        </Reveal>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "CollectionPage", name: `${brand.name} homepage`, url: brand.url })} />
    </>
  );
}
