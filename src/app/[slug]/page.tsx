import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categories, categoryBySlug } from "@/data/taxonomy";
import { countries, countryBySlug } from "@/data/countries";
import { corePageBySlug } from "@/data/pages";
import { allArticles, byCategory, byCountry } from "@/lib/content";
import { pageMeta, jsonLd, breadcrumbLd } from "@/lib/seo";
import { ArticleCard, Breadcrumbs, SectionHead } from "@/components/Cards";
import Reveal from "@/components/Reveal";
import NewsletterForm from "@/components/NewsletterForm";
import ContactForm from "@/components/ContactForm";
import { categoryOverride } from "@/lib/db";
import { brand } from "@/config/brand";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = categoryBySlug(slug);
  if (cat) {
    const o = safeOverride(slug);
    return pageMeta(o?.seo_title || cat.name, o?.seo_description || cat.intro.slice(0, 155), `/${slug}/`);
  }
  const country = countryBySlug(slug);
  if (country) return pageMeta(`${country.name} Real Estate Hub`, country.intro.slice(0, 155), `/${slug}/`);
  if (slug === "contact") return pageMeta("Contact Us", "Contact the editorial team with corrections, pitches and partnership enquiries.", "/contact/");
  if (slug === "sitemap") return pageMeta("Sitemap", "Every section of the site in one page: categories, countries, calculators and policies.", "/sitemap/");
  const core = corePageBySlug(slug);
  if (core) return pageMeta(core.title, core.description, `/${slug}/`);
  return pageMeta("Not Found", "This page does not exist.", `/${slug}/`, { noindex: true });
}
function safeOverride(slug: string) { try { return categoryOverride(slug); } catch { return undefined; } }

export default async function SlugPage({ params }: Props) {
  const { slug } = await params;
  const cat = categoryBySlug(slug);
  if (cat) {
    const o = safeOverride(slug);
    const intro = o?.intro || cat.intro;
    const guides = byCategory(slug);
    return (
      <div className="wrap py-10">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: cat.name }]} />
        <div className="mt-6 max-w-3xl">
          <span className="block w-14 h-2 rounded-full mb-4" style={{ background: cat.color }} />
          <h1 className="font-display text-4xl md:text-5xl font-bold">{o?.name || cat.name}</h1>
          <p className="mt-4 text-lg text-[#24344a] leading-relaxed">{intro}</p>
        </div>
        <section className="mt-10">
          <SectionHead kicker="Subtopics" title={`Inside ${cat.name}`} />
          <div className="flex flex-wrap gap-2">
            {cat.subcategories.map((s) => (
              <Link key={s.slug} href={`/${cat.slug}/${s.slug}/`} className="bg-white border border-[#e5ddcb] rounded-full px-4 py-2 text-sm font-semibold hover:border-[#b98a2f] hover:-translate-y-0.5 transition-transform">{s.name}</Link>
            ))}
          </div>
        </section>
        <section className="mt-12">
          <SectionHead kicker="Guides" title={guides.length ? `Latest ${cat.name} guides` : "Guides in production"} />
          {guides.length ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{guides.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
          ) : (
            <p className="rounded-2xl border border-[#e5ddcb] bg-[#f7f2e9] p-6 text-[#24344a] leading-relaxed">
              This hub and its {cat.subcategories.length} subtopics are mapped and live. Long-form guides for this section are in editorial production and will appear here as they pass fact checking. In the meantime, explore the subtopics above or the <Link href="/resources/" className="font-semibold text-[#0f766e] hover:underline">guide library</Link>.
            </p>
          )}
        </section>
        <section className="mt-12 grid md:grid-cols-4 gap-4">
          {countries.map((c) => (
            <Link key={c.slug} href={`/${c.slug}/`} className="card rounded-2xl border border-[#e5ddcb] bg-white p-5 block">
              <p className="text-xs font-bold uppercase tracking-wider text-[#b98a2f]">Country hub</p>
              <p className="font-display text-xl font-bold mt-1">{c.name}</p>
            </Link>
          ))}
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "CollectionPage", name: cat.name, description: intro, url: `${brand.url}/${cat.slug}/` })} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, { name: cat.name, path: `/${cat.slug}/` }]))} />
      </div>
    );
  }
  const country = countryBySlug(slug);
  if (country) {
    const guides = byCountry(country.name).filter((a) => a.country === country.name);
    const globalGuides = byCountry(country.name).filter((a) => a.country === "Global").slice(0, 3);
    return (
      <div>
        <section className="hero-bg text-white">
          <div className="wrap py-14">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: country.name }]} />
            <h1 className="font-display text-4xl md:text-6xl font-bold mt-5">{country.name} <span className="gold-text">Real Estate Hub</span></h1>
            <p className="mt-5 text-lg text-[#c8d6e4] leading-relaxed max-w-3xl">{country.intro}</p>
            <p className="mt-3 text-sm text-[#a9bccd]">{country.currencyNote}</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {country.keyTopics.map((t) => (
                <Link key={t} href={`/search/?q=${encodeURIComponent(t)}`} className="border border-white/30 rounded-full px-4 py-2 text-sm font-semibold hover:border-[#d9b45b] hover:text-[#d9b45b] transition-colors">{t}</Link>
              ))}
            </div>
          </div>
        </section>
        <div className="wrap py-12 grid lg:grid-cols-[2fr_1fr] gap-12">
          <div>
            <Reveal>
              <SectionHead kicker={country.regionLabel} title={`${country.regionLabel} guides`} href={`/${country.slug}/${country.regionPath}/`} linkLabel={`All ${country.regionLabel.toLowerCase()}`} />
              <div className="grid sm:grid-cols-2 gap-4">
                {country.regions.map((r) => (
                  <Link key={r.slug} href={`/${country.slug}/${country.regionPath}/${r.slug}/`} className="card rounded-2xl border border-[#e5ddcb] bg-white p-5 block">
                    <h3 className="font-display text-xl font-bold">{r.name}</h3>
                    <p className="text-sm text-[#5b6b7a] mt-1">Buying, renting, tax and law notes for {r.name}, labelled {country.name}.</p>
                  </Link>
                ))}
              </div>
            </Reveal>
            <Reveal className="mt-12">
              <SectionHead kicker="Cities" title="City hubs" href={`/${country.slug}/cities/`} linkLabel="All cities" />
              <div className="flex flex-wrap gap-2">
                {country.cities.map((c) => (
                  <Link key={c.slug} href={`/${country.slug}/cities/${c.slug}/`} className="bg-white border border-[#e5ddcb] rounded-full px-4 py-2 text-sm font-semibold hover:border-[#b98a2f] hover:-translate-y-0.5 transition-transform">{c.name}</Link>
                ))}
              </div>
            </Reveal>
            {(guides.length > 0 || globalGuides.length > 0) && (
              <Reveal className="mt-12">
                <SectionHead kicker="Guides" title={`${country.name} and global guides`} />
                <div className="grid md:grid-cols-2 gap-6">
                  {[...guides, ...globalGuides].slice(0, 6).map((a) => <ArticleCard key={a.slug} a={a} />)}
                </div>
              </Reveal>
            )}
          </div>
          <aside className="space-y-8">
            <div className="rounded-2xl border border-[#e5ddcb] bg-[#f7f2e9] p-6">
              <h2 className="font-display text-xl font-bold">Local terminology</h2>
              <ul className="mt-3 space-y-2 text-sm text-[#24344a]">
                {country.terminology.map((t) => <li key={t}>◆ {t}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-[#e5ddcb] bg-white p-6">
              <h2 className="font-display text-xl font-bold">Explore topics</h2>
              <ul className="mt-3 space-y-2 text-sm font-semibold">
                {categories.slice(0, 8).map((c) => <li key={c.slug}><Link href={`/${c.slug}/`} className="hover:text-[#b98a2f]">{c.name}</Link></li>)}
              </ul>
            </div>
            <div className="rounded-2xl bg-[#0d1b2a] text-white p-6">
              <h2 className="font-display text-xl font-bold">{country.short} weekly briefing</h2>
              <p className="text-sm text-[#a9bccd] mt-2 mb-4">Country-labelled guides and news context, once a week.</p>
              <NewsletterForm compact />
            </div>
          </aside>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "CollectionPage", name: `${country.name} Real Estate Hub`, description: country.intro, url: `${brand.url}/${country.slug}/` })} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, { name: country.name, path: `/${country.slug}/` }]))} />
      </div>
    );
  }
  if (slug === "contact") {
    return (
      <div className="wrap py-10 max-w-3xl">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact" }]} />
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-6">Contact Us</h1>
        <p className="mt-4 text-lg text-[#24344a] leading-relaxed">Corrections, contributor pitches, advertising and partnership enquiries all start here. Messages are stored securely in our database and read by the editorial team.</p>
        <div className="mt-8"><ContactForm /></div>
      </div>
    );
  }
  if (slug === "sitemap") {
    return (
      <div className="wrap py-10">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Sitemap" }]} />
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-6">Sitemap</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
          <section><h2 className="font-display text-2xl font-bold mb-3">Categories</h2>
            <ul className="space-y-1.5 text-sm">{categories.map((c) => <li key={c.slug}><Link href={`/${c.slug}/`} className="hover:text-[#b98a2f] font-medium">{c.name}</Link> <span className="text-[#5b6b7a]">({c.subcategories.length} subtopics)</span></li>)}</ul></section>
          <section><h2 className="font-display text-2xl font-bold mb-3">Countries</h2>
            <ul className="space-y-1.5 text-sm">{countries.map((c) => <li key={c.slug}><Link href={`/${c.slug}/`} className="hover:text-[#b98a2f] font-medium">{c.name} hub</Link></li>)}</ul>
            <h2 className="font-display text-2xl font-bold mt-8 mb-3">Tools</h2>
            <ul className="space-y-1.5 text-sm">
              <li><Link href="/calculators/" className="hover:text-[#b98a2f] font-medium">Calculators</Link></li>
              <li><Link href="/glossary/" className="hover:text-[#b98a2f] font-medium">Glossary</Link></li>
              <li><Link href="/research/" className="hover:text-[#b98a2f] font-medium">Research</Link></li>
              <li><Link href="/search/" className="hover:text-[#b98a2f] font-medium">Search</Link></li>
            </ul></section>
          <section><h2 className="font-display text-2xl font-bold mb-3">Guides</h2>
            <ul className="space-y-1.5 text-sm">{allArticles().map((a) => <li key={a.slug}><Link href={`/guides/${a.slug}/`} className="hover:text-[#b98a2f] font-medium">{a.title}</Link></li>)}</ul></section>
        </div>
      </div>
    );
  }
  const core = corePageBySlug(slug);
  if (core) {
    return (
      <div className="wrap py-10 max-w-3xl">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: core.title }]} />
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-6">{core.title}</h1>
        <p className="mt-4 text-lg text-[#5b6b7a]">{core.description}</p>
        <div className="prose-body mt-8">
          {core.body.map((s) => (
            <section key={s.heading}><h2>{s.heading}</h2>{s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}</section>
          ))}
        </div>
        {slug === "newsletter" && <div className="mt-8 rounded-2xl bg-[#f7f2e9] border border-[#e5ddcb] p-6"><NewsletterForm /></div>}
        {slug === "resources" && (
          <div className="mt-10 grid md:grid-cols-2 gap-6 -mx-0 lg:-mx-40">
            {allArticles().map((a) => <ArticleCard key={a.slug} a={a} />)}
          </div>
        )}
        {slug === "research" && (
          <p className="mt-6"><Link href="/market-insights/" className="font-semibold text-[#0f766e] hover:underline">Market Insights guides →</Link></p>
        )}
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "WebPage", name: core.title, description: core.description, url: `${brand.url}/${core.slug}/` })} />
      </div>
    );
  }
  notFound();
}
