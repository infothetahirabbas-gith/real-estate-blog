import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categoryBySlug } from "@/data/taxonomy";
import { countryBySlug } from "@/data/countries";
import { byCategory } from "@/lib/content";
import { pageMeta, jsonLd, breadcrumbLd } from "@/lib/seo";
import { ArticleCard, Breadcrumbs, SectionHead } from "@/components/Cards";
import { brand } from "@/config/brand";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string; sub: string }> };
function resolve(slug: string, sub: string) {
  const cat = categoryBySlug(slug);
  if (cat) { const s = cat.subcategories.find((x) => x.slug === sub); if (s) return { kind: "sub" as const, cat, s }; }
  const country = countryBySlug(slug);
  if (country && (sub === country.regionPath || sub === "cities")) return { kind: "places" as const, country, sub };
  return null;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, sub } = await params; const r = resolve(slug, sub);
  if (!r) return pageMeta("Not Found", "This page does not exist.", `/${slug}/${sub}/`, { noindex: true });
  if (r.kind === "sub") {
    const hasGuide = byCategory(r.cat.slug).some((a) => a.subcategory.toLowerCase() === r.s.name.toLowerCase());
    return pageMeta(`${r.s.name}: ${r.cat.name} Guide Hub`,
      `${r.s.name} explained within ${r.cat.name}: key questions, checklists and jurisdiction-labelled guides for the USA, UK, Canada and Australia.`,
      `/${slug}/${sub}/`, { noindex: !hasGuide });
  }
  const label = r.sub === "cities" ? "City Hubs" : `${r.country.regionLabel} Guides`;
  return pageMeta(`${r.country.name} ${label}`, `${label} for ${r.country.name}: buying, renting, mortgages, tax and law, labelled by jurisdiction.`, `/${slug}/${sub}/`);
}
export default async function SubPage({ params }: Props) {
  const { slug, sub } = await params; const r = resolve(slug, sub);
  if (!r) notFound();
  if (r.kind === "places") {
    const places = r.sub === "cities" ? r.country.cities : r.country.regions;
    const label = r.sub === "cities" ? "City Hubs" : `${r.country.regionLabel} Guides`;
    return (
      <div className="wrap py-10">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: r.country.name, href: `/${r.country.slug}/` }, { name: label }]} />
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-6">{r.country.name} {label}</h1>
        <p className="mt-4 text-lg text-[#24344a] leading-relaxed max-w-3xl">
          {r.sub === "cities"
            ? `City hubs organise ${r.country.name} property knowledge by place: what to check locally before buying, renting or investing, and which rules are set nationally versus locally.`
            : `${r.country.regionLabel} matter in ${r.country.name} because tax, tenancy and transaction rules are often set at this level. Each guide below states its jurisdiction plainly.`}
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {places.map((pl) => (
            <Link key={pl.slug} href={`/${r.country.slug}/${sub}/${pl.slug}/`} className="card rounded-2xl border border-[#e5ddcb] bg-white p-6 block">
              <h2 className="font-display text-2xl font-bold">{pl.name}</h2>
              <p className="text-sm text-[#5b6b7a] mt-1">{pl.region}, {r.country.name}</p>
              <p className="text-sm font-semibold text-[#0f766e] mt-3">Open the {pl.name} hub →</p>
            </Link>
          ))}
        </div>
      </div>
    );
  }
  const guides = byCategory(r.cat.slug);
  const matching = guides.filter((a) => a.subcategory.toLowerCase() === r.s.name.toLowerCase());
  const related = (matching.length ? matching : guides).slice(0, 3);
  const siblings = r.cat.subcategories.filter((x) => x.slug !== r.s.slug).slice(0, 10);
  return (
    <div className="wrap py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: r.cat.name, href: `/${r.cat.slug}/` }, { name: r.s.name }]} />
      <div className="mt-6 max-w-3xl">
        <span className="block w-14 h-2 rounded-full mb-4" style={{ background: r.cat.color }} />
        <h1 className="font-display text-4xl md:text-5xl font-bold">{r.s.name}</h1>
        <p className="mt-4 text-lg text-[#24344a] leading-relaxed">
          {r.s.name} sits inside our {r.cat.name} hub. This page collects the questions readers ask most about {r.s.name.toLowerCase()}, the guides that answer them, and the checks to run before you act. Where rules differ between the United States, United Kingdom, Canada and Australia, guides are labelled by jurisdiction and never blended.
        </p>
      </div>
      <section className="mt-10 grid lg:grid-cols-2 gap-8">
        <div className="rounded-2xl border border-[#e5ddcb] bg-[#f7f2e9] p-6">
          <h2 className="font-display text-2xl font-bold">Before you act on {r.s.name.toLowerCase()}</h2>
          <ul className="mt-4 space-y-2.5 text-[#24344a] leading-relaxed">
            <li>◆ Confirm which country, state or province rules apply to your situation.</li>
            <li>◆ Separate one-off costs from recurring costs, and get both in writing.</li>
            <li>◆ Check the date and source behind any figure quoted to you.</li>
            <li>◆ Use qualified local professionals for legal, tax and mortgage decisions.</li>
            <li>◆ Compare total cost and risk, not a single headline number.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-[#e5ddcb] bg-white p-6">
          <h2 className="font-display text-2xl font-bold">Related subtopics</h2>
          <div className="flex flex-wrap gap-2 mt-4">
            {siblings.map((s) => (
              <Link key={s.slug} href={`/${r.cat.slug}/${s.slug}/`} className="bg-[#f7f2e9] border border-[#e5ddcb] rounded-full px-4 py-2 text-sm font-semibold hover:border-[#b98a2f]">{s.name}</Link>
            ))}
          </div>
          <p className="mt-5 text-sm"><Link href="/calculators/" className="font-semibold text-[#0f766e] hover:underline">Run the numbers with our calculators →</Link></p>
        </div>
      </section>
      <section className="mt-12">
        <SectionHead kicker="Guides" title={matching.length ? `${r.s.name} guides` : `From the ${r.cat.name} hub`} href={`/${r.cat.slug}/`} linkLabel={`All ${r.cat.name}`} />
        {related.length ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{related.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
        ) : (
          <p className="rounded-2xl border border-[#e5ddcb] bg-[#f7f2e9] p-6 text-[#24344a]">Long-form guides for this subtopic are in editorial production. This hub is kept out of search indexes until a full guide publishes, so readers never land on a thin page from search.</p>
        )}
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, { name: r.cat.name, path: `/${r.cat.slug}/` }, { name: r.s.name, path: `/${r.cat.slug}/${r.s.slug}/` }]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "CollectionPage", name: r.s.name, url: `${brand.url}/${r.cat.slug}/${r.s.slug}/` })} />
    </div>
  );
}
