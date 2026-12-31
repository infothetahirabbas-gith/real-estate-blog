import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categories, categoryBySlug } from "@/data/taxonomy";
import { countries, countryBySlug } from "@/data/countries";
import { byCategory } from "@/lib/content";
import { pageMeta, jsonLd, breadcrumbLd } from "@/lib/seo";
import { ArticleCard, Breadcrumbs, CategoryCard, SectionHead, guideIndexForSlug } from "@/components/Cards";
import Reveal from "@/components/Reveal";
import HubFaq from "@/components/HubFaq";
import { brand } from "@/config/brand";
import { categoryImages, countryImages, heroImage } from "@/data/images";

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
  return pageMeta(`${r.country.name} ${label}`, `${label} for ${r.country.name}: buying, renting, mortgages, tax and law, labelled by jurisdiction.`, `/${slug}/${sub}/`, { noindex: true });
}

function HeroBand({
  image,
  kicker,
  title,
  intro,
  breadcrumbs,
  children,
}: {
  image: { src: string; alt: string };
  kicker: string;
  title: string;
  intro: string;
  breadcrumbs: { name: string; href?: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-[#0d1b2a] text-white">
      <Image src={image.src} alt={image.alt} fill sizes="100vw" priority className="kenburns object-cover" />
      <span className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a]/95 via-[#0d1b2a]/75 to-[#0d1b2a]/25" aria-hidden="true" />
      <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d1b2a]/90 to-transparent" aria-hidden="true" />
      <div className="wrap relative z-10 py-12 md:py-16">
        <Breadcrumbs items={breadcrumbs} dark />
        <p className="rise mt-8 text-xs font-bold uppercase tracking-[0.25em] text-[#d9b45b]">{kicker}</p>
        <h1 className="rise rise-1 font-display mt-3 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">{title}</h1>
        <p className="rise rise-2 mt-5 max-w-3xl text-lg leading-relaxed text-[#c8d6e4]">{intro}</p>
        {children}
      </div>
    </section>
  );
}

export default async function SubPage({ params }: Props) {
  const { slug, sub } = await params; const r = resolve(slug, sub);
  if (!r) notFound();
  if (r.kind === "places") {
    const places = r.sub === "cities" ? r.country.cities : r.country.regions;
    const label = r.sub === "cities" ? "City Hubs" : `${r.country.regionLabel} Guides`;
    const otherLabel = r.sub === "cities" ? `${r.country.regionLabel} guides` : "City hubs";
    const otherPath = r.sub === "cities" ? r.country.regionPath : "cities";
    return (
      <div>
        <HeroBand
          image={countryImages[r.country.slug] ?? heroImage}
          kicker={`${r.country.name} · Jurisdiction labelled`}
          title={`${r.country.name} ${label}`}
          intro={
            r.sub === "cities"
              ? `City hubs organise ${r.country.name} property knowledge by place: what to check locally before buying, renting or investing, and which rules are set nationally versus locally.`
              : `${r.country.regionLabel} matter in ${r.country.name} because tax, tenancy and transaction rules are often set at this level. Each guide below states its jurisdiction plainly.`
          }
          breadcrumbs={[{ name: "Home", href: "/" }, { name: r.country.name, href: `/${r.country.slug}/` }, { name: label }]}
        >
          <div className="mt-7 flex flex-wrap gap-2">
            <span className="chip rounded-full bg-[#b98a2f] px-4 py-2 text-sm font-semibold text-white">{places.length} hubs</span>
            <Link href={`/${r.country.slug}/${otherPath}/`} className="chip rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:border-[#d9b45b] hover:text-[#d9b45b]">
              {otherLabel} →
            </Link>
            <Link href={`/${r.country.slug}/`} className="chip rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:border-[#d9b45b] hover:text-[#d9b45b]">
              {r.country.name} hub
            </Link>
          </div>
        </HeroBand>
        <div className="wrap py-12">
          <Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {places.map((pl, i) => (
                <Link
                  key={pl.slug}
                  href={`/${r.country.slug}/${sub}/${pl.slug}/`}
                  className="card card-hover group relative block overflow-hidden rounded-3xl border border-[#e5ddcb] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <span className="relative block aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src={(countryImages[r.country.slug] ?? heroImage).src}
                      alt={(countryImages[r.country.slug] ?? heroImage).alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      loading="lazy"
                      className="img-zoom object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: `${(i % 4) * 33}% center` }}
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-[#0d1b2a]/70 to-transparent" aria-hidden="true" />
                    <span className="chip absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0d1b2a] backdrop-blur">
                      {pl.region}, {r.country.name}
                    </span>
                  </span>
                  <span className="block p-5">
                    <span className="font-display block text-2xl font-bold group-hover:text-[#b98a2f]">{pl.name}</span>
                    <span className="mt-1 block text-sm text-[#5b6b7a]">Local checks, key topics and jurisdiction-labelled guides for {pl.name}.</span>
                    <span className="mt-3 block text-sm font-semibold text-[#0f766e]">
                      Open the {pl.name} hub <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <HubFaq title={`${r.country.name} ${label.toLowerCase()} questions`} faqs={[
              { question: `Why are ${r.country.name} place hubs kept out of search indexes?`, answer: "Place hubs are orientation pages with a shared structure. Until a unique local guide with sourced, dated local data publishes for a place, its hub stays crawlable for readers but out of search indexes and the sitemap." },
              { question: `Which jurisdiction decides property rules in ${r.country.name}?`, answer: r.country.intro },
              { question: "Are local prices published on these hubs?", answer: "No. We do not publish invented market statistics. Figures appear only when they can be sourced, dated and attributed." },
            ]} />
          </Reveal>
          <Reveal className="mt-14">
            <SectionHead kicker="By topic" title={`Explore ${r.country.name} by topic`} href={`/${r.country.slug}/`} linkLabel={`${r.country.name} hub`} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categories.slice(0, 8).map((c) => (
                <CategoryCard key={c.slug} c={c} compact />
              ))}
            </div>
          </Reveal>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, { name: r.country.name, path: `/${r.country.slug}/` }, { name: label, path: `/${r.country.slug}/${sub}/` }]))} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "CollectionPage", name: `${r.country.name} ${label}`, url: `${brand.url}/${r.country.slug}/${sub}/` })} />
      </div>
    );
  }
  const guides = byCategory(r.cat.slug);
  const matching = guides.filter((a) => a.subcategory.toLowerCase() === r.s.name.toLowerCase());
  const related = (matching.length ? matching : guides).slice(0, 3);
  const siblings = r.cat.subcategories.filter((x) => x.slug !== r.s.slug).slice(0, 10);
  const base = guideIndexForSlug(r.s.slug);
  return (
    <div>
      <HeroBand
        image={categoryImages[r.cat.slug] ?? heroImage}
        kicker={`${r.cat.name} · Subtopic`}
        title={r.s.name}
        intro={`${r.s.name} sits inside our ${r.cat.name} hub. This page collects the questions readers ask most about ${r.s.name.toLowerCase()}, the guides that answer them, and the checks to run before you act. Where rules differ between the United States, United Kingdom, Canada and Australia, guides are labelled by jurisdiction and never blended.`}
        breadcrumbs={[{ name: "Home", href: "/" }, { name: r.cat.name, href: `/${r.cat.slug}/` }, { name: r.s.name }]}
      >
        <div className="mt-7 flex flex-wrap items-center gap-2">
          <Link href={`/${r.cat.slug}/`} className="chip rounded-full bg-[#b98a2f] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#d9b45b] hover:text-[#0d1b2a]">
            {r.cat.name} hub
          </Link>
          {countries.map((c) => (
            <Link key={c.slug} href={`/${c.slug}/`} className="chip rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:border-[#d9b45b] hover:text-[#d9b45b]">
              {c.short}
            </Link>
          ))}
          <span className="block h-1.5 w-20 rounded-full" style={{ background: r.cat.color }} aria-hidden="true" />
        </div>
      </HeroBand>
      <div className="wrap py-12">
        <Reveal>
          <section className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#e5ddcb] bg-[#f7f2e9] p-6 md:p-8">
              <h2 className="font-display text-2xl font-bold">Before you act on {r.s.name.toLowerCase()}</h2>
              <ul className="mt-5 space-y-3 leading-relaxed text-[#24344a]">
                {[
                  "Confirm which country, state or province rules apply to your situation.",
                  "Separate one-off costs from recurring costs, and get both in writing.",
                  "Check the date and source behind any figure quoted to you.",
                  "Use qualified local professionals for legal, tax and mortgage decisions.",
                  "Compare total cost and risk, not a single headline number.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#0f766e] text-xs font-bold text-white" aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-[#e5ddcb] bg-white p-6 md:p-8">
              <h2 className="font-display text-2xl font-bold">Related subtopics</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {siblings.map((s) => (
                  <Link key={s.slug} href={`/${r.cat.slug}/${s.slug}/`} className="chip rounded-full border border-[#e5ddcb] bg-[#f7f2e9] px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-[#b98a2f]">
                    {s.name}
                  </Link>
                ))}
              </div>
              <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                <Link href="/calculators/" className="text-[#0f766e] hover:underline">Run the numbers with our calculators →</Link>
                <Link href="/glossary/" className="text-[#0f766e] hover:underline">Glossary →</Link>
              </p>
            </div>
          </section>
        </Reveal>
        <Reveal className="mt-14">
          <section>
            <SectionHead kicker="Guides" title={matching.length ? `${r.s.name} guides` : `From the ${r.cat.name} hub`} href={`/${r.cat.slug}/`} linkLabel={`All ${r.cat.name}`} />
            {related.length ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {related.map((a, i) => (
                  <ArticleCard key={a.slug} a={a} imageIndex={base + i} />
                ))}
              </div>
            ) : (
              <p className="rounded-2xl border border-[#e5ddcb] bg-[#f7f2e9] p-6 text-[#24344a]">Long-form guides for this subtopic are in editorial production. This hub is kept out of search indexes until a full guide publishes, so readers never land on a thin page from search.</p>
            )}
          </section>
        </Reveal>
        <Reveal>
          <HubFaq title={`${r.s.name} questions`} faqs={[
            { question: `What does this ${r.s.name} hub cover?`, answer: `${r.s.name} within ${r.cat.name}: the guides that answer the main questions, the checks to run before acting, and jurisdiction labels wherever rules differ between the United States, United Kingdom, Canada and Australia.` },
            { question: "Are rules the same in every country covered?", answer: "No. Tax, tenancy, mortgage and transaction rules are jurisdiction specific. Guides are labelled by country, state or province and never blended." },
            { question: "Where should I verify figures before acting?", answer: "With the official local authority or a qualified local professional. We do not publish unverified rates or market statistics." },
          ]} />
        </Reveal>
        <Reveal className="mt-14">
          <section>
            <SectionHead kicker="Related hubs" title="Keep exploring" href="/sitemap/" linkLabel="Full sitemap" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categories.filter((c) => c.slug !== r.cat.slug).slice(0, 4).map((c) => (
                <CategoryCard key={c.slug} c={c} compact />
              ))}
            </div>
          </section>
        </Reveal>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, { name: r.cat.name, path: `/${r.cat.slug}/` }, { name: r.s.name, path: `/${r.cat.slug}/${r.s.slug}/` }]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "CollectionPage", name: r.s.name, url: `${brand.url}/${r.cat.slug}/${r.s.slug}/` })} />
    </div>
  );
}
