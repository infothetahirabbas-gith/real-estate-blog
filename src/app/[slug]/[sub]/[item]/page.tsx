import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { countryBySlug } from "@/data/countries";
import { categories } from "@/data/taxonomy";
import { byCountry } from "@/lib/content";
import { pageMeta, jsonLd, breadcrumbLd } from "@/lib/seo";
import { ArticleCard, Breadcrumbs, SectionHead } from "@/components/Cards";
import { brand } from "@/config/brand";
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
  return pageMeta(`${r.place.name} ${r.isCity ? "City" : r.country.regionLabel.replace(/s$/, "")} Real Estate Guide Hub, ${r.country.name}`,
    `Buying, renting, mortgages, tax and property law orientation for ${r.place.name}, ${r.country.name}, with jurisdiction labels and local checks. No invented market statistics.`,
    `/${slug}/${sub}/${item}/`);
}
export default async function PlacePage({ params }: Props) {
  const { slug, sub, item } = await params; const r = resolve(slug, sub, item);
  if (!r) notFound();
  const { country, place } = r;
  const guides = byCountry(country.name).slice(0, 3);
  const siblings = (r.isCity ? country.cities : country.regions).filter((x) => x.slug !== place.slug);
  return (
    <div className="wrap py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: country.name, href: `/${country.slug}/` },
        { name: r.isCity ? "Cities" : country.regionLabel, href: `/${country.slug}/${sub}/` }, { name: place.name }]} />
      <div className="mt-6 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b98a2f]">{place.region} · {country.name}</p>
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-2">{place.name} Real Estate Hub</h1>
        <p className="mt-4 text-lg text-[#24344a] leading-relaxed">
          {place.name} property decisions run on two layers: {country.name} national rules for finance and consumer protection, and {place.region} rules for much of the tax, tenancy and transaction detail. This hub keeps the layers separate, points to the guides that explain each one, and lists the local checks to run before buying, renting or investing in {place.name}. We publish no {place.name} price or rent figure here until it can be sourced, dated and attributed.
        </p>
        <p className="mt-3 text-sm text-[#5b6b7a]">{country.currencyNote}</p>
      </div>
      <section className="mt-10 grid lg:grid-cols-2 gap-8">
        <div className="rounded-2xl border border-[#e5ddcb] bg-[#f7f2e9] p-6">
          <h2 className="font-display text-2xl font-bold">Local checks for {place.name}</h2>
          <ul className="mt-4 space-y-2.5 text-[#24344a] leading-relaxed">
            <li>◆ Which {place.region} taxes and charges apply to your purchase or tenancy, and who collects them.</li>
            <li>◆ Local planning, zoning and short-term rental rules for the exact address.</li>
            <li>◆ Tenancy deposit, notice and dispute rules that apply in {place.region}.</li>
            <li>◆ Flood, insurance and building-condition factors for the neighbourhood.</li>
            <li>◆ Transport, schools and services verified on the ground, not from listing copy.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-[#e5ddcb] bg-white p-6">
          <h2 className="font-display text-2xl font-bold">{country.name} key topics</h2>
          <ul className="mt-4 space-y-2.5">
            {country.keyTopics.map((t) => (
              <li key={t}><Link href={`/search/?q=${encodeURIComponent(t)}`} className="font-semibold text-[#0f766e] hover:underline">{t} →</Link></li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-[#5b6b7a]">Terminology here: {country.terminology.slice(0, 3).join("; ")}.</p>
        </div>
      </section>
      <section className="mt-12">
        <SectionHead kicker="Start with topics" title={`Explore ${place.name} by topic`} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.slice(0, 8).map((c) => (
            <Link key={c.slug} href={`/${c.slug}/`} className="card rounded-2xl border border-[#e5ddcb] bg-white p-5 block">
              <span className="block w-10 h-1.5 rounded-full mb-3" style={{ background: c.color }} />
              <h3 className="font-display text-lg font-bold">{c.name}</h3>
              <p className="text-xs text-[#5b6b7a] mt-1">{c.subcategories.length} subtopics, {country.name} labelled where relevant</p>
            </Link>
          ))}
        </div>
      </section>
      {guides.length > 0 && (
        <section className="mt-12">
          <SectionHead kicker="Guides" title={`${country.name} and global guides`} href={`/${country.slug}/`} linkLabel={`${country.name} hub`} />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{guides.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
        </section>
      )}
      <section className="mt-12">
        <SectionHead kicker="Nearby hubs" title={`More ${r.isCity ? "cities" : country.regionLabel.toLowerCase()} in ${country.name}`} href={`/${country.slug}/${sub}/`} linkLabel="View all" />
        <div className="flex flex-wrap gap-2">
          {siblings.map((s) => (
            <Link key={s.slug} href={`/${country.slug}/${sub}/${s.slug}/`} className="bg-white border border-[#e5ddcb] rounded-full px-4 py-2 text-sm font-semibold hover:border-[#b98a2f]">{s.name}</Link>
          ))}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, { name: country.name, path: `/${country.slug}/` }, { name: place.name, path: `/${country.slug}/${sub}/${place.slug}/` }]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "CollectionPage", name: `${place.name} Real Estate Hub`, url: `${brand.url}/${country.slug}/${sub}/${place.slug}/` })} />
    </div>
  );
}
