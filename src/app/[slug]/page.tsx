import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categories, categoryBySlug } from "@/data/taxonomy";
import { countries, countryBySlug } from "@/data/countries";
import { corePageBySlug } from "@/data/pages";
import { allArticles, byCategory, byCountry } from "@/lib/content";
import { pageMeta, jsonLd, breadcrumbLd } from "@/lib/seo";
import { ArticleCard, Breadcrumbs, CategoryCard, CountryCard, SectionHead, guideIndexForSlug } from "@/components/Cards";
import Reveal from "@/components/Reveal";
import HubFaq from "@/components/HubFaq";
import NewsletterForm from "@/components/NewsletterForm";
import ContactForm from "@/components/ContactForm";
import { categoryOverride } from "@/lib/db";
import { brand } from "@/config/brand";
import { categoryImages, countryImages, guideImageForIndex, heroImage, sectionImages } from "@/data/images";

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

function HeroBand({
  image,
  kicker,
  title,
  intro,
  children,
  breadcrumbs,
}: {
  image: { src: string; alt: string };
  kicker: string;
  title: React.ReactNode;
  intro?: string;
  children?: React.ReactNode;
  breadcrumbs: { name: string; href?: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-[#0d1b2a] text-white">
      <Image src={image.src} alt={image.alt} fill sizes="100vw" priority className="kenburns object-cover" />
      <span className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a]/95 via-[#0d1b2a]/75 to-[#0d1b2a]/25" aria-hidden="true" />
      <span className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0d1b2a]/90 to-transparent" aria-hidden="true" />
      <div className="wrap relative z-10 py-12 md:py-16">
        <Breadcrumbs items={breadcrumbs} dark />
        <p className="rise mt-8 text-xs font-bold uppercase tracking-[0.25em] text-[#d9b45b]">{kicker}</p>
        <h1 className="rise rise-1 font-display mt-3 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">{title}</h1>
        {intro && <p className="rise rise-2 mt-5 max-w-3xl text-lg leading-relaxed text-[#c8d6e4]">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export default async function SlugPage({ params }: Props) {
  const { slug } = await params;
  const cat = categoryBySlug(slug);
  if (cat) {
    const o = safeOverride(slug);
    const intro = o?.intro || cat.intro;
    const guides = byCategory(slug);
    const relatedCats = categories.filter((c) => c.slug !== slug).slice(0, 4);
    const base = guideIndexForSlug(slug);
    return (
      <div>
        <HeroBand
          image={categoryImages[slug] ?? heroImage}
          kicker="Topic hub · USA · UK · Canada · Australia"
          title={o?.name || cat.name}
          intro={intro}
          breadcrumbs={[{ name: "Home", href: "/" }, { name: cat.name }]}
        >
          <div className="mt-7 flex flex-wrap gap-2">
            <span className="chip rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
              <strong className="text-[#d9b45b]">{cat.subcategories.length}</strong> subtopics
            </span>
            <span className="chip rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
              <strong className="text-[#d9b45b]">{guides.length}</strong> {guides.length === 1 ? "guide" : "guides"} published
            </span>
            <span className="chip rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">Jurisdiction labelled</span>
            <span className="mt-1 block h-1.5 w-24 rounded-full" style={{ background: cat.color }} aria-hidden="true" />
          </div>
        </HeroBand>
        <div className="wrap py-12">
          <Reveal>
            <section>
              <SectionHead kicker="Subtopics" title={`Inside ${cat.name}`} />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cat.subcategories.map((s, i) => (
                  <Link
                    key={s.slug}
                    href={`/${cat.slug}/${s.slug}/`}
                    className="card card-hover group flex items-center justify-between gap-3 rounded-2xl border border-[#e5ddcb] bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#b98a2f] hover:shadow-lg"
                  >
                    <span className="min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#b98a2f]">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display block text-lg font-bold leading-snug group-hover:text-[#b98a2f]">{s.name}</span>
                    </span>
                    <span aria-hidden="true" className="shrink-0 text-[#0f766e] transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </Link>
                ))}
              </div>
            </section>
          </Reveal>
          <Reveal className="mt-14">
            <section>
              <SectionHead kicker="Guides" title={guides.length ? `Latest ${cat.name} guides` : "Guides in production"} href="/resources/" linkLabel="Guide library" />
              {guides.length ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {guides.map((a, i) => (
                    <ArticleCard key={a.slug} a={a} imageIndex={base + i} />
                  ))}
                </div>
              ) : (
                <p className="rounded-2xl border border-[#e5ddcb] bg-[#f7f2e9] p-6 leading-relaxed text-[#24344a]">
                  This hub and its {cat.subcategories.length} subtopics are mapped and live. Long-form guides for this section are in editorial production and will appear here as they pass fact checking. In the meantime, explore the subtopics above or the <Link href="/resources/" className="font-semibold text-[#0f766e] hover:underline">guide library</Link>.
                </p>
              )}
            </section>
          </Reveal>
          <Reveal className="mt-14">
            <section>
              <SectionHead kicker="By country" title={`${cat.name} rules differ by jurisdiction`} />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {countries.map((c) => (
                  <CountryCard key={c.slug} c={c} />
                ))}
              </div>
            </section>
          </Reveal>
          <Reveal className="mt-14">
            <section>
              <SectionHead kicker="Related hubs" title="Keep exploring" href="/sitemap/" linkLabel="Full sitemap" />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {relatedCats.map((c) => (
                  <CategoryCard key={c.slug} c={c} compact />
                ))}
              </div>
              <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                <Link href="/calculators/" className="text-[#0f766e] hover:underline">Run the numbers: calculators →</Link>
                <Link href="/glossary/" className="text-[#0f766e] hover:underline">Plain-language glossary →</Link>
                <Link href="/search/" className="text-[#0f766e] hover:underline">Search all guides →</Link>
              </p>
            </section>
          </Reveal>
        </div>
        <div className="wrap pb-12">
          <HubFaq title={`${cat.name} questions`} faqs={[
            { question: `What does the ${cat.name} hub cover?`, answer: intro },
            { question: "Are rules labelled by country?", answer: "Yes. Where rules differ between the United States, United Kingdom, Canada and Australia, guides carry the jurisdiction in the title and text and are never blended." },
            { question: "Are market statistics published here?", answer: "Only when sourced, dated and attributed. We do not publish invented prices, rates or rankings to fill a hub." },
          ]} />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "CollectionPage", name: cat.name, description: intro, url: `${brand.url}/${cat.slug}/` })} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, { name: cat.name, path: `/${cat.slug}/` }]))} />
      </div>
    );
  }
  const country = countryBySlug(slug);
  if (country) {
    const guides = byCountry(country.name).filter((a) => a.country === country.name);
    const globalGuides = byCountry(country.name).filter((a) => a.country === "Global").slice(0, 3);
    const shownGuides = [...guides, ...globalGuides].slice(0, 6);
    const otherCountries = countries.filter((c) => c.slug !== country.slug);
    return (
      <div>
        <HeroBand
          image={countryImages[country.slug] ?? heroImage}
          kicker="Country ecosystem"
          title={
            <>
              {country.name} <span className="shine-text gold-text">Real Estate Hub</span>
            </>
          }
          intro={country.intro}
          breadcrumbs={[{ name: "Home", href: "/" }, { name: country.name }]}
        >
          <p className="mt-3 text-sm text-[#a9bccd]">{country.currencyNote}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {country.keyTopics.map((t) => (
              <Link key={t} href={`/search/?q=${encodeURIComponent(t)}`} className="chip rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:-translate-y-0.5 hover:border-[#d9b45b] hover:text-[#d9b45b]">
                {t}
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
            <span className="chip rounded-full bg-[#b98a2f] px-4 py-2 text-white">{country.regions.length} {country.regionLabel.toLowerCase()}</span>
            <span className="chip rounded-full bg-white/15 px-4 py-2 backdrop-blur">{country.cities.length} city hubs</span>
            <span className="chip rounded-full bg-white/15 px-4 py-2 backdrop-blur">{guides.length} {country.name} guides</span>
          </div>
        </HeroBand>
        <div className="wrap grid gap-12 py-12 lg:grid-cols-[2fr_1fr]">
          <div className="min-w-0">
            <Reveal>
              <SectionHead kicker={country.regionLabel} title={`${country.regionLabel} guides`} href={`/${country.slug}/${country.regionPath}/`} linkLabel={`All ${country.regionLabel.toLowerCase()}`} />
              <div className="grid gap-4 sm:grid-cols-2">
                {country.regions.map((r) => (
                  <Link key={r.slug} href={`/${country.slug}/${country.regionPath}/${r.slug}/`} className="card card-hover group block rounded-2xl border border-[#e5ddcb] bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#b98a2f] hover:shadow-lg">
                    <h3 className="font-display text-xl font-bold group-hover:text-[#b98a2f]">{r.name}</h3>
                    <p className="mt-1 text-sm text-[#5b6b7a]">Buying, renting, tax and law notes for {r.name}, labelled {country.name}.</p>
                    <p className="mt-3 text-sm font-semibold text-[#0f766e]">
                      Open hub <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </p>
                  </Link>
                ))}
              </div>
            </Reveal>
            <Reveal className="mt-12">
              <SectionHead kicker="Cities" title="City hubs" href={`/${country.slug}/cities/`} linkLabel="All cities" />
              <div className="flex flex-wrap gap-2">
                {country.cities.map((c) => (
                  <Link key={c.slug} href={`/${country.slug}/cities/${c.slug}/`} className="chip rounded-full border border-[#e5ddcb] bg-white px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-[#b98a2f]">
                    {c.name}
                  </Link>
                ))}
              </div>
            </Reveal>
            {shownGuides.length > 0 && (
              <Reveal className="mt-12">
                <SectionHead kicker="Guides" title={`${country.name} and global guides`} href="/resources/" linkLabel="Guide library" />
                <div className="grid gap-6 md:grid-cols-2">
                  {shownGuides.map((a, i) => (
                    <ArticleCard key={a.slug} a={a} imageIndex={guideIndexForSlug(country.slug) + i} />
                  ))}
                </div>
              </Reveal>
            )}
          </div>
          <aside className="min-w-0 space-y-8">
            <div className="rounded-2xl border border-[#e5ddcb] bg-[#f7f2e9] p-6">
              <h2 className="font-display text-xl font-bold">Local terminology</h2>
              <ul className="mt-3 space-y-2 text-sm text-[#24344a]">
                {country.terminology.map((t) => (
                  <li key={t} className="flex gap-2">
                    <span className="text-[#b98a2f]" aria-hidden="true">◆</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm">
                <Link href="/glossary/" className="font-semibold text-[#0f766e] hover:underline">Full glossary →</Link>
              </p>
            </div>
            <div className="rounded-2xl border border-[#e5ddcb] bg-white p-6">
              <h2 className="font-display text-xl font-bold">Explore topics</h2>
              <ul className="mt-3 space-y-2 text-sm font-semibold">
                {categories.slice(0, 8).map((c) => (
                  <li key={c.slug}>
                    <Link href={`/${c.slug}/`} className="flex items-center gap-2 transition-colors hover:text-[#b98a2f]">
                      <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: c.color }} aria-hidden="true" />
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm">
                <Link href="/calculators/" className="font-semibold text-[#0f766e] hover:underline">Calculators →</Link>
              </p>
            </div>
            <div className="relative overflow-hidden rounded-2xl bg-[#0d1b2a] p-6 text-white">
              <Image src={sectionImages.newsletter.src} alt={sectionImages.newsletter.alt} fill sizes="400px" loading="lazy" className="object-cover opacity-30" />
              <div className="relative z-10">
                <h2 className="font-display text-xl font-bold">{country.short} weekly briefing</h2>
                <p className="mb-4 mt-2 text-sm text-[#c8d6e4]">Country-labelled guides and news context, once a week.</p>
                <Link href="#newsletter" className="btn-primary btn-sm inline-flex">Subscribe free</Link>
              </div>
            </div>
          </aside>
        </div>
        <div className="wrap pb-14">
          <Reveal>
            <SectionHead kicker="Other country ecosystems" title="Compare jurisdictions, never blend them" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {otherCountries.map((c) => (
                <CountryCard key={c.slug} c={c} />
              ))}
            </div>
          </Reveal>
        </div>
        <div className="wrap pb-12">
          <HubFaq title={`${country.name} real estate questions`} faqs={[
            { question: `How is ${country.name} property law organised?`, answer: country.intro },
            { question: `What terminology should I know in ${country.name}?`, answer: country.terminology.join("; ") + "." },
            { question: "Are city prices published on this hub?", answer: "No. City and region hubs are orientation pages kept out of search indexes until unique local guides with sourced, dated data publish. We do not invent market statistics." },
            { question: "What currency are examples in?", answer: country.currencyNote },
          ]} />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "CollectionPage", name: `${country.name} Real Estate Hub`, description: country.intro, url: `${brand.url}/${country.slug}/` })} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, { name: country.name, path: `/${country.slug}/` }]))} />
      </div>
    );
  }
  if (slug === "contact") {
    return (
      <div>
        <HeroBand
          image={heroImage}
          kicker="Editorial team"
          title="Contact Us"
          intro="Corrections, contributor pitches, advertising and partnership enquiries all start here. Messages are stored securely in our database and read by the editorial team."
          breadcrumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]}
        />
        <div className="wrap max-w-3xl py-12">
          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    );
  }
  if (slug === "sitemap") {
    return (
      <div className="wrap py-10">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Sitemap" }]} />
        <h1 className="font-display mt-6 text-4xl font-bold md:text-5xl">Sitemap</h1>
        <p className="mt-3 max-w-2xl text-[#5b6b7a]">Every section of the site in one page: categories, countries, calculators, glossary and guides.</p>
        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          <section>
            <h2 className="font-display mb-3 text-2xl font-bold">Categories</h2>
            <ul className="space-y-1.5 text-sm">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`} className="font-medium hover:text-[#b98a2f]">{c.name}</Link>{" "}
                  <span className="text-[#5b6b7a]">({c.subcategories.length} subtopics)</span>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-display mb-3 text-2xl font-bold">Countries</h2>
            <ul className="space-y-1.5 text-sm">
              {countries.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`} className="font-medium hover:text-[#b98a2f]">{c.name} hub</Link>
                </li>
              ))}
            </ul>
            <h2 className="font-display mb-3 mt-8 text-2xl font-bold">Tools</h2>
            <ul className="space-y-1.5 text-sm">
              <li><Link href="/calculators/" className="font-medium hover:text-[#b98a2f]">Calculators</Link></li>
              <li><Link href="/glossary/" className="font-medium hover:text-[#b98a2f]">Glossary</Link></li>
              <li><Link href="/research/" className="font-medium hover:text-[#b98a2f]">Research</Link></li>
              <li><Link href="/search/" className="font-medium hover:text-[#b98a2f]">Search</Link></li>
            </ul>
          </section>
          <section>
            <h2 className="font-display mb-3 text-2xl font-bold">Guides</h2>
            <ul className="space-y-1.5 text-sm">
              {allArticles().map((a) => (
                <li key={a.slug}>
                  <Link href={`/guides/${a.slug}/`} className="font-medium hover:text-[#b98a2f]">{a.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    );
  }
  const core = corePageBySlug(slug);
  if (core) {
    const coreImage =
      slug === "research" ? sectionImages.research : slug === "newsletter" ? sectionImages.newsletter : slug === "resources" ? guideImageForIndex(2) : heroImage;
    return (
      <div>
        <HeroBand image={coreImage} kicker={brand.name} title={core.title} intro={core.description} breadcrumbs={[{ name: "Home", href: "/" }, { name: core.title }]} />
        <div className="wrap py-12">
          <Reveal>
            <div className="prose-body max-w-3xl">
              {core.body.map((s) => (
                <section key={s.heading}>
                  <h2>{s.heading}</h2>
                  {s.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </section>
              ))}
            </div>
          </Reveal>
          {slug === "newsletter" && (
            <Reveal className="mt-8 max-w-3xl">
              <div className="relative overflow-hidden rounded-3xl text-white">
                <Image src={sectionImages.newsletter.src} alt={sectionImages.newsletter.alt} fill sizes="(max-width: 768px) 100vw, 768px" loading="lazy" className="object-cover" />
                <span className="absolute inset-0 bg-[#0d1b2a]/80" aria-hidden="true" />
                <div className="relative z-10 p-6 md:p-8">
                  <h2 className="font-display text-2xl font-bold">Choose your country edition</h2>
                  <p className="mb-5 mt-2 text-sm text-[#c8d6e4]">Consent-based, unsubscribe in one click, and we never sell subscriber data.</p>
                  <div className="rounded-2xl bg-white p-5 text-[#0d1b2a]">
                    <NewsletterForm />
                  </div>
                </div>
              </div>
            </Reveal>
          )}
          {slug === "resources" && (
            <Reveal className="mt-10">
              <SectionHead kicker="Guide library" title={`${allArticles().length} guides, jurisdiction labelled`} href="/search/" linkLabel="Search guides" />
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {allArticles().map((a, i) => (
                  <ArticleCard key={a.slug} a={a} imageIndex={i} />
                ))}
              </div>
            </Reveal>
          )}
          {slug === "research" && (
            <Reveal className="mt-8">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <CategoryCard c={categories.find((c) => c.slug === "market-insights") ?? categories[0]} compact />
                <Link href="/calculators/" className="card card-hover group block rounded-2xl border border-[#e5ddcb] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <p className="text-2xl text-[#b98a2f]" aria-hidden="true">∑</p>
                  <p className="font-display mt-2 text-xl font-bold group-hover:text-[#b98a2f]">Calculators</p>
                  <p className="mt-1 text-sm text-[#5b6b7a]">Worked examples with formulas shown and rates entered by you.</p>
                </Link>
                <Link href="/glossary/" className="card card-hover group block rounded-2xl border border-[#e5ddcb] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <p className="text-2xl text-[#b98a2f]" aria-hidden="true">Aa</p>
                  <p className="font-display mt-2 text-xl font-bold group-hover:text-[#b98a2f]">Glossary</p>
                  <p className="mt-1 text-sm text-[#5b6b7a]">Property terms defined plainly, with country context.</p>
                </Link>
              </div>
              <p className="mt-6">
                <Link href="/market-insights/" className="font-semibold text-[#0f766e] hover:underline">Market Insights guides →</Link>
              </p>
            </Reveal>
          )}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "WebPage", name: core.title, description: core.description, url: `${brand.url}/${core.slug}/` })} />
      </div>
    );
  }
  notFound();
}
