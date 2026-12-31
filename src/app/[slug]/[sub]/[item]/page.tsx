import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { countries, countryBySlug } from "@/data/countries";
import { categories } from "@/data/taxonomy";
import { byCountry } from "@/lib/content";
import { pageMeta, jsonLd, breadcrumbLd } from "@/lib/seo";
import { ArticleCard, Breadcrumbs, CategoryCard, CountryCard, SectionHead, guideIndexForSlug } from "@/components/Cards";
import Reveal from "@/components/Reveal";
import HubFaq from "@/components/HubFaq";
import { brand } from "@/config/brand";
import { countryImages, heroImage } from "@/data/images";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string; sub: string; item: string }> };
function resolve(slug: string, sub: string, item: string) {
  const country = countryBySlug(slug); if (!country) return null;
  const list = sub === "cities" ? country.cities : sub === country.regionPath ? country.regions : null;
  if (!list) return null;
  const place = list.find((x) => x.slug === item); if (!place) return null;
  return { country, sub, place, isCity: sub === "cities" };
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, sub, item } = await params; const r = resolve(slug, sub, item);
  if (!r) return pageMeta("Not Found", "This page does not exist.", `/${slug}/${sub}/${item}/`, { noindex: true });
  return pageMeta(`${r.place.name} ${r.isCity ? "City" : r.country.regionLabel === "States and Territories" ? "State or Territory" : r.country.regionLabel.replace(/s$/, "")} Real Estate Guide Hub, ${r.country.name}`,
    `Buying, renting, mortgages, tax and property law orientation for ${r.place.name}, ${r.country.name}, with jurisdiction labels and local checks. No invented market statistics.`,
    `/${slug}/${sub}/${item}/`, { noindex: true });
}
export default async function PlacePage({ params }: Props) {
  const { slug, sub, item } = await params; const r = resolve(slug, sub, item);
  if (!r) notFound();
  const { country, place } = r;
  const guides = byCountry(country.name).slice(0, 3);
  const siblings = (r.isCity ? country.cities : country.regions).filter((x) => x.slug !== place.slug);
  const image = countryImages[country.slug] ?? heroImage;
  const base = guideIndexForSlug(place.slug);
  return (
    <div>
      <section className="relative overflow-hidden bg-[#0d1b2a] text-white">
        <Image src={image.src} alt={image.alt} fill sizes="100vw" priority className="kenburns object-cover" />
        <span className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a]/95 via-[#0d1b2a]/75 to-[#0d1b2a]/25" aria-hidden="true" />
        <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d1b2a]/90 to-transparent" aria-hidden="true" />
        <div className="wrap relative z-10 py-12 md:py-16">
          <Breadcrumbs
            dark
            items={[
              { name: "Home", href: "/" },
              { name: country.name, href: `/${country.slug}/` },
              { name: r.isCity ? "Cities" : country.regionLabel, href: `/${country.slug}/${sub}/` },
              { name: place.name },
            ]}
          />
          <p className="rise mt-8 text-xs font-bold uppercase tracking-[0.25em] text-[#d9b45b]">
            {place.region} · {country.name}
          </p>
          <h1 className="rise rise-1 font-display mt-3 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            {place.name} <span className="shine-text gold-text">Real Estate Hub</span>
          </h1>
          <p className="rise rise-2 mt-5 max-w-3xl text-lg leading-relaxed text-[#c8d6e4]">
            {place.name} property decisions run on two layers: {country.name} national rules for finance and consumer protection, and {place.region} rules for much of the tax, tenancy and transaction detail. This hub keeps the layers separate, points to the guides that explain each one, and lists the local checks to run before buying, renting or investing in {place.name}. We publish no {place.name} price or rent figure here until it can be sourced, dated and attributed.
          </p>
          <p className="mt-3 text-sm text-[#a9bccd]">{country.currencyNote}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            <Link href={`/${country.slug}/`} className="chip rounded-full bg-[#b98a2f] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#d9b45b] hover:text-[#0d1b2a]">
              {country.name} hub
            </Link>
            <Link href={`/${country.slug}/${sub}/`} className="chip rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:border-[#d9b45b] hover:text-[#d9b45b]">
              All {r.isCity ? "cities" : country.regionLabel.toLowerCase()}
            </Link>
            <Link href="/calculators/" className="chip rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:border-[#d9b45b] hover:text-[#d9b45b]">
              Calculators
            </Link>
          </div>
        </div>
      </section>
      <div className="wrap py-12">
        <Reveal>
          <section className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#e5ddcb] bg-[#f7f2e9] p-6 md:p-8">
              <h2 className="font-display text-2xl font-bold">Local checks for {place.name}</h2>
              <ul className="mt-5 space-y-3 leading-relaxed text-[#24344a]">
                {[
                  `Which ${place.region} taxes and charges apply to your purchase or tenancy, and who collects them.`,
                  "Local planning, zoning and short-term rental rules for the exact address.",
                  `Tenancy deposit, notice and dispute rules that apply in ${place.region}.`,
                  "Flood, insurance and building-condition factors for the neighbourhood.",
                  "Transport, schools and services verified on the ground, not from listing copy.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#0f766e] text-xs font-bold text-white" aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-[#e5ddcb] bg-white p-6 md:p-8">
              <h2 className="font-display text-2xl font-bold">{country.name} key topics</h2>
              <ul className="mt-4 space-y-2.5">
                {country.keyTopics.map((t) => (
                  <li key={t}>
                    <Link href={`/search/?q=${encodeURIComponent(t)}`} className="group font-semibold text-[#0f766e] hover:underline">
                      {t} <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-[#5b6b7a]">Terminology here: {country.terminology.slice(0, 3).join("; ")}.</p>
              <p className="mt-3 text-sm">
                <Link href="/glossary/" className="font-semibold text-[#0f766e] hover:underline">Plain-language glossary →</Link>
              </p>
            </div>
          </section>
        </Reveal>
        <Reveal className="mt-14">
          <section>
            <SectionHead kicker="Start with topics" title={`Explore ${place.name} by topic`} href="/sitemap/" linkLabel="All topics" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categories.slice(0, 8).map((c) => (
                <CategoryCard key={c.slug} c={c} compact />
              ))}
            </div>
            <p className="mt-4 text-sm text-[#5b6b7a]">Topic guides are labelled {country.name} where the rules are jurisdiction specific, and Global where the concept travels.</p>
          </section>
        </Reveal>
        {guides.length > 0 && (
          <Reveal className="mt-14">
            <section>
              <SectionHead kicker="Guides" title={`${country.name} and global guides`} href={`/${country.slug}/`} linkLabel={`${country.name} hub`} />
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {guides.map((a, i) => (
                  <ArticleCard key={a.slug} a={a} imageIndex={base + i} />
                ))}
              </div>
            </section>
          </Reveal>
        )}
        <Reveal className="mt-14">
          <section>
            <SectionHead kicker="Jurisdiction layers" title={`Which rules are set where for ${place.name}`} />
            <div className="overflow-x-auto rounded-2xl border border-[#e5ddcb] bg-white">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead><tr className="bg-[#f7f2e9]">{["Layer", "Typically decides", "Your check"].map((h) => (<th key={h} scope="col" className="px-4 py-3 font-bold">{h}</th>))}</tr></thead>
                <tbody>
                  {[
                    [`${country.name} national`, "Mortgage and consumer-protection framework, national taxes where they apply", "Use country-labelled guides for the national concept"],
                    [`${place.region}`, "Much of the property tax, tenancy and transaction detail", `Confirm ${place.region} rules before signing anything`],
                    [`${place.name} local`, "Planning, zoning, permits and short-term rental rules for the exact address", "Check the exact address, not only the city name"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-[#e5ddcb]">{row.map((cell, ci) => (<td key={ci} className="px-4 py-3 leading-relaxed text-[#24344a]">{cell}</td>))}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-[#5b6b7a]">Locality: {place.name}, {place.region}, {country.name}. {country.currencyNote} This orientation hub is kept out of search indexes until a unique {place.name} guide with sourced local data publishes, so readers never land on a near-identical page from search.</p>
            <HubFaq title={`${place.name} real estate questions`} faqs={[
              { question: `Are ${place.name} property prices and rents published here?`, answer: `No. We publish no ${place.name} price or rent figure until it can be sourced, dated and attributed. Use the country guides for method, then verify local figures with official or primary local sources.` },
              { question: `Which rules matter most in ${place.name}?`, answer: `${country.name} national rules for finance and consumer protection, ${place.region} rules for much of the tax, tenancy and transaction detail, and ${place.name} local planning and zoning for the exact address.` },
              { question: `What terminology should I know in ${country.name}?`, answer: country.terminology.join("; ") + "." },
              { question: "Where do I start reading?", answer: `Start with the ${country.name} hub and the key topics linked on this page, then run the numbers with our calculators before speaking to qualified local professionals.` },
            ]} />
          </section>
        </Reveal>
        <Reveal className="mt-14">
          <section>
            <SectionHead kicker="Nearby hubs" title={`More ${r.isCity ? "cities" : country.regionLabel.toLowerCase()} in ${country.name}`} href={`/${country.slug}/${sub}/`} linkLabel="View all" />
            <div className="flex flex-wrap gap-2">
              {siblings.map((s) => (
                <Link key={s.slug} href={`/${country.slug}/${sub}/${s.slug}/`} className="chip rounded-full border border-[#e5ddcb] bg-white px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-[#b98a2f]">
                  {s.name}
                </Link>
              ))}
            </div>
          </section>
        </Reveal>
        <Reveal className="mt-14">
          <section>
            <SectionHead kicker="Other country ecosystems" title="Compare jurisdictions, never blend them" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {countries.filter((c) => c.slug !== country.slug).map((c) => (
                <CountryCard key={c.slug} c={c} />
              ))}
            </div>
          </section>
        </Reveal>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, { name: country.name, path: `/${country.slug}/` }, { name: place.name, path: `/${country.slug}/${sub}/${place.slug}/` }]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "CollectionPage", name: `${place.name} Real Estate Hub`, url: `${brand.url}/${country.slug}/${sub}/${place.slug}/` })} />
    </div>
  );
}
