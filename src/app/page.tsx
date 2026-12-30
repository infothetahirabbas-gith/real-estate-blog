import Image from "next/image";
import Link from "next/link";
import { brand } from "@/config/brand";
import { categories } from "@/data/taxonomy";
import { countries } from "@/data/countries";
import { glossary } from "@/data/glossary";
import { allArticles, byCategory, type Article } from "@/lib/content";
import { pageMeta, jsonLd } from "@/lib/seo";
import { ArticleCard, CategoryCard, CountryCard, SectionHead, guideIndexForSlug } from "@/components/Cards";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import NewsletterForm from "@/components/NewsletterForm";
import { calculatorList } from "@/data/calculators";
import { categoryImages, guideImageForIndex, heroImage, sectionImages } from "@/data/images";

export const metadata = pageMeta("Global Real Estate Knowledge for Buyers, Sellers, Renters and Investors", brand.description, "/");
export const dynamic = "force-dynamic";

type Variant = "rows" | "lead" | "offset" | "dark" | "split" | "numbers" | "banner" | "checklist" | "collage";

function Chips({ slug, dark = false, limit = 8 }: { slug: string; dark?: boolean; limit?: number }) {
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {cat.subcategories.slice(0, limit).map((s) => (
        <Link
          key={s.slug}
          href={`/${slug}/${s.slug}/`}
          className={
            dark
              ? "chip rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-[#d9b45b] hover:text-[#d9b45b]"
              : "chip rounded-full border border-[#e5ddcb] bg-white px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-[#b98a2f]"
          }
        >
          {s.name}
        </Link>
      ))}
    </div>
  );
}

function GuideLine({ a, index, dark = false }: { a: Article; index: number; dark?: boolean }) {
  const img = guideImageForIndex(index);
  return (
    <Link
      href={`/guides/${a.slug}/`}
      className={`group flex min-w-0 items-center gap-4 rounded-2xl border p-3 transition duration-300 hover:-translate-y-0.5 ${
        dark ? "border-white/15 bg-white/10 backdrop-blur hover:border-[#d9b45b]" : "border-[#e5ddcb] bg-white hover:border-[#b98a2f] hover:shadow-lg"
      }`}
    >
      <span className="relative block aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-xl sm:w-32">
        <Image src={img.src} alt={img.alt} fill sizes="128px" loading="lazy" className="img-zoom object-cover transition-transform duration-700 group-hover:scale-105" />
      </span>
      <span className="min-w-0">
        <span className={`block text-[11px] font-bold uppercase tracking-wider ${dark ? "text-[#d9b45b]" : "text-[#b98a2f]"}`}>
          {a.country} · {a.readingMinutes} min read
        </span>
        <span className={`font-display mt-1 block text-lg font-bold leading-snug ${dark ? "text-white" : ""}`}>{a.title}</span>
        <span className={`mt-1 line-clamp-2 block text-sm leading-relaxed ${dark ? "text-[#c8d6e4]" : "text-[#5b6b7a]"}`}>{a.excerpt}</span>
      </span>
    </Link>
  );
}

function ImagePanel({ slug, label, tall = false }: { slug: string; label: string; tall?: boolean }) {
  const img = categoryImages[slug] ?? heroImage;
  return (
    <Link href={`/${slug}/`} className="group relative block h-full min-h-64 overflow-hidden rounded-3xl" aria-label={label}>
      <Image
        src={img.src}
        alt={img.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 560px"
        loading="lazy"
        className="img-zoom object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-[#0d1b2a]/85 via-transparent to-transparent" aria-hidden="true" />
      <span className={`absolute inset-x-0 bottom-0 z-10 p-5 text-white min-[480px]:p-6 ${tall ? "md:p-8" : ""}`}>
        <span className="chip inline-block rounded-full bg-[#b98a2f] px-3 py-1 text-[11px] font-bold uppercase tracking-wider">{label}</span>
        <span className="font-display mt-3 block text-2xl font-bold leading-snug">
          Open the hub <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
        </span>
      </span>
    </Link>
  );
}

/** One PRD category section. Each variant is a deliberately different layout. */
function GuideSection({ kicker, title, slug, variant }: { kicker: string; title: string; slug: string; variant: Variant }) {
  const items = byCategory(slug).slice(0, 3);
  const cat = categories.find((c) => c.slug === slug);
  const base = guideIndexForSlug(slug);
  const head = (dark = false) => <SectionHead kicker={kicker} title={title} href={`/${slug}/`} linkLabel={`All ${cat?.name || title}`} dark={dark} />;
  const emptyNote = (
    <p className="rounded-2xl border border-[#e5ddcb] bg-[#f7f2e9] p-6 leading-relaxed text-[#24344a]">
      Guides for this section are in editorial production. The hub and its subtopics are live now, and long-form guides will appear here as they pass fact checking.
    </p>
  );

  if (variant === "dark" || variant === "banner") {
    const img = categoryImages[slug] ?? heroImage;
    return (
      <section className="relative overflow-hidden bg-[#0d1b2a] text-white">
        {variant === "banner" && (
          <>
            <Image src={img.src} alt={img.alt} fill sizes="100vw" loading="lazy" className="object-cover opacity-40" />
            <span className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a] via-[#0d1b2a]/80 to-[#0d1b2a]/30" aria-hidden="true" />
          </>
        )}
        <div className="wrap section-pad relative py-14">
          <Reveal>
            {head(true)}
            <div className="grid items-stretch gap-8 lg:grid-cols-[1fr_1.2fr]">
              {variant === "dark" ? (
                <ImagePanel slug={slug} label={cat?.name || title} tall />
              ) : (
                <div className="flex flex-col justify-center">
                  <p className="max-w-md text-lg leading-relaxed text-[#c8d6e4]">{cat?.intro}</p>
                  <div className="mt-6">
                    <Chips slug={slug} dark />
                  </div>
                </div>
              )}
              <div className="flex flex-col gap-4">
                {items.length ? items.map((a, i) => <GuideLine key={a.slug} a={a} index={base + i} dark />) : emptyNote}
                {variant === "dark" && <Chips slug={slug} dark limit={6} />}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  if (variant === "split" || variant === "collage" || variant === "checklist") {
    return (
      <section className="wrap section-pad py-12">
        <Reveal>
          {head()}
          <div className={`grid items-stretch gap-8 ${variant === "split" ? "lg:grid-cols-[1.1fr_1fr]" : "lg:grid-cols-2"}`}>
            <ImagePanel slug={slug} label={cat?.name || title} tall={variant === "collage"} />
            <div className="flex min-w-0 flex-col gap-4">
              {variant === "checklist" ? (
                <>
                  {items.map((a) => (
                    <Link key={a.slug} href={`/guides/${a.slug}/`} className="group flex items-start gap-3 rounded-2xl border border-[#e5ddcb] bg-white p-5 transition hover:border-[#b98a2f]">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#0f766e] text-sm font-bold text-white" aria-hidden="true">✓</span>
                      <span className="min-w-0">
                        <span className="font-display block text-lg font-bold leading-snug group-hover:text-[#b98a2f]">{a.title}</span>
                        <span className="mt-1 block text-sm text-[#5b6b7a]">
                          {a.country} · {a.readingMinutes} min read · ends with a usable checklist
                        </span>
                      </span>
                    </Link>
                  ))}
                  {!items.length && emptyNote}
                  <Chips slug={slug} />
                </>
              ) : (
                <>
                  {items.length ? items.map((a, i) => <GuideLine key={a.slug} a={a} index={base + i} />) : emptyNote}
                  <Chips slug={slug} limit={6} />
                  {variant === "split" && (
                    <Link href="/calculators/mortgage-payment/" className="btn-primary inline-flex w-fit items-center gap-2 rounded-xl bg-[#b98a2f] px-5 py-3 font-semibold text-white transition hover:bg-[#9a7424]">
                      Run a payment example →
                    </Link>
                  )}
                </>
              )}
            </div>
          </div>
        </Reveal>
      </section>
    );
  }

  if (variant === "lead") {
    return (
      <section className="bg-[#f7f2e9]">
        <div className="wrap section-pad py-12">
          <Reveal>
            {head()}
            <div className="grid items-stretch gap-6 lg:grid-cols-2">
              {items[0] ? <ArticleCard a={items[0]} imageIndex={base} large /> : <ImagePanel slug={slug} label={cat?.name || title} />}
              <div className="flex min-w-0 flex-col gap-4">
                {items.slice(1).map((a, i) => (
                  <GuideLine key={a.slug} a={a} index={base + i + 1} />
                ))}
                <div className="rounded-2xl border border-[#e5ddcb] bg-white p-5">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#b98a2f]">Buying subtopics</p>
                  <Chips slug={slug} />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  if (variant === "numbers") {
    return (
      <section className="wrap section-pad py-12">
        <Reveal>
          {head()}
          <div className="grid items-stretch gap-8 lg:grid-cols-[1.3fr_1fr]">
            <ol className="flex min-w-0 flex-col divide-y divide-[#e5ddcb]">
              {items.map((a, i) => (
                <li key={a.slug}>
                  <Link href={`/guides/${a.slug}/`} className="group flex items-baseline gap-5 py-5">
                    <span className="font-display shrink-0 text-5xl font-bold text-[#e5ddcb] transition-colors group-hover:text-[#d9b45b]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#b98a2f]">
                        {a.country} · {a.readingMinutes} min read
                      </span>
                      <span className="font-display mt-1 block text-2xl font-bold leading-snug group-hover:text-[#b98a2f]">{a.title}</span>
                      <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-[#5b6b7a]">{a.excerpt}</span>
                    </span>
                  </Link>
                </li>
              ))}
              {!items.length && <li className="py-5">{emptyNote}</li>}
              <li className="pt-5">
                <Chips slug={slug} limit={6} />
              </li>
            </ol>
            <ImagePanel slug={slug} label={cat?.name || title} />
          </div>
        </Reveal>
      </section>
    );
  }

  if (variant === "offset") {
    return (
      <section className="wrap section-pad py-12">
        <Reveal>
          {head()}
          <div className="grid gap-6 pb-2 md:grid-cols-3">
            {items.map((a, i) => (
              <div key={a.slug} className={i === 1 ? "md:translate-y-6" : ""}>
                <ArticleCard a={a} imageIndex={base + i} />
              </div>
            ))}
            {items.length < 3 && (
              <div className={items.length === 1 ? "md:translate-y-6" : ""}>
                <ImagePanel slug={slug} label={cat?.name || title} />
              </div>
            )}
            {items.length < 2 && (
              <div className="rounded-3xl border border-[#e5ddcb] bg-[#f7f2e9] p-6">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#b98a2f]">Subtopics</p>
                <Chips slug={slug} />
              </div>
            )}
          </div>
          {items.length >= 2 && (
            <div className="mt-10">
              <Chips slug={slug} limit={6} />
            </div>
          )}
        </Reveal>
      </section>
    );
  }

  // rows (news)
  return (
    <section className="wrap section-pad py-12">
      <Reveal>
        {head()}
        <div className="grid items-stretch gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex min-w-0 flex-col gap-4">
            {items.length ? items.map((a, i) => <GuideLine key={a.slug} a={a} index={base + i} />) : emptyNote}
            <Chips slug={slug} limit={6} />
          </div>
          <ImagePanel slug={slug} label={cat?.name || title} />
        </div>
      </Reveal>
    </section>
  );
}

export default function HomePage() {
  const all = allArticles();
  const featured = all.filter((a) => a.featured);
  const latest = [...all].sort((x, y) => y.publishedAt.localeCompare(x.publishedAt));
  const hero = latest[0] || featured[0] || all[0];
  const featuredRow = latest.slice(1, 6);
  const ultimate = [...all].sort((x, y) => y.readingMinutes - x.readingMinutes).slice(0, 4);
  const editorPicks = (featured.length ? featured : all).slice(0, 5);
  const subTotal = categories.reduce((n, c) => n + c.subcategories.length, 0);
  const trending = ["How much house can I afford", "Mortgage points", "House hacking", "Rent affordability", "Tenant screening", "Triple net lease", "Townhouse vs condo", "Months of supply", "Easements", "What to fix before selling"];
  const countChips = [
    { value: categories.length, label: "categories", href: "#categories" },
    { value: countries.length, label: "countries", href: "#countries" },
    { value: all.length, label: "guides", href: "#featured" },
    { value: calculatorList.length, label: "calculators", href: "#calculators" },
    { value: glossary.length, label: "glossary terms", href: "#glossary" },
  ];
  const heroImg = hero ? (hero.image ?? guideImageForIndex(guideIndexForSlug(hero.slug))) : heroImage;

  return (
    <>
      {/* 1 Announcement bar is global (header). 2 Hero. 3 Featured story. */}
      <section className="relative overflow-hidden bg-[#0d1b2a] text-white">
        <Image src={heroImage.src} alt={heroImage.alt} fill sizes="100vw" priority className="kenburns object-cover object-center" />
        <span className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a]/95 via-[#0d1b2a]/78 to-[#0d1b2a]/30 max-lg:bg-gradient-to-b max-lg:from-[#0d1b2a]/88 max-lg:via-[#0d1b2a]/72 max-lg:to-[#0d1b2a]/55" aria-hidden="true" />
        <span className="hero-grain absolute inset-0" aria-hidden="true" />
        <span className="hero-orb pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#d9b45b]/25 blur-3xl" aria-hidden="true" />
        <span className="hero-orb-2 pointer-events-none absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-[#0f766e]/30 blur-3xl" aria-hidden="true" />
        <span className="pointer-events-none absolute inset-y-0 w-1/3 overflow-hidden" aria-hidden="true"><span className="hero-sweep absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent" /></span>
        <span className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0d1b2a] to-transparent" aria-hidden="true" />
        <div className="wrap relative z-10 pb-8 pt-10 min-[480px]:pt-14 md:pb-12 md:pt-20 xl:pt-24">
          <div className="grid items-center gap-8 md:gap-10 lg:grid-cols-[1.15fr_1fr] xl:gap-14">
            <div className="min-w-0">
              <p className="rise text-xs font-bold uppercase tracking-[0.25em] text-[#d9b45b]">USA · UK · Canada · Australia</p>
              <h1 className="hero-title rise rise-1 font-display mt-4 max-w-[13ch] font-bold">
                Real estate, explained like it <span className="shine-text gold-text">actually works.</span>
              </h1>
              <p className="rise rise-2 mt-5 max-w-xl text-base leading-relaxed text-[#d7e3ef] min-[480px]:text-lg">
                Buying, selling, renting, investing and mortgages across four countries, with every legal and tax rule labelled by jurisdiction and every number sourced or shown as a worked example.
              </p>
              <div className="rise rise-3 mt-7 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
                <Link href="/buying/" className="btn-primary rounded-xl bg-[#b98a2f] px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[#d9b45b] hover:text-[#0d1b2a]">
                  Start with buying guides
                </Link>
                <Link href="/calculators/" className="btn-ghost rounded-xl border border-white/50 bg-white/5 px-6 py-3.5 font-semibold text-white backdrop-blur transition-colors hover:border-[#d9b45b] hover:text-[#d9b45b]">
                  Try the calculators
                </Link>
              </div>
              <form action="/search/" className="mt-7 flex max-w-xl rounded-2xl bg-white/95 p-1.5 shadow-2xl ring-1 ring-white/40 backdrop-blur">
                <label className="sr-only" htmlFor="hero-search">Search guides</label>
                <input id="hero-search" name="q" placeholder="Search: stamp duty, rental yield, conveyancing..." className="min-h-12 min-w-0 flex-1 px-3 text-base text-[#0d1b2a] outline-none" />
                <button className="min-h-12 shrink-0 rounded-xl bg-[#0d1b2a] px-4 font-semibold text-white hover:bg-[#13293f] min-[480px]:px-5">Search</button>
              </form>
              <ul className="mt-7 grid grid-cols-2 gap-2 min-[640px]:flex min-[640px]:flex-wrap" aria-label="Site contents at a glance">
                {countChips.map((chip, i) => (
                  <li key={chip.label} className="floaty" style={{ animationDelay: `${i * 0.7}s` }}>
                    <Link
                      href={chip.href}
                      className="chip flex w-full items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-2 text-sm text-white shadow-lg backdrop-blur transition hover:border-[#d9b45b] hover:text-[#d9b45b] min-[640px]:w-auto min-[640px]:px-4"
                    >
                      <strong className="font-display text-lg leading-none text-[#d9b45b]">{chip.value}</strong> {chip.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {hero && (
              <article className="hero-frame min-w-0 overflow-hidden rounded-3xl bg-white text-[#0d1b2a] shadow-2xl lg:floaty">
                <Link href={`/guides/${hero.slug}/`} className="group relative block overflow-hidden" aria-label={hero.title}>
                  <span className="relative block aspect-[16/10] w-full">
                    <Image src={heroImg.src} alt={heroImg.alt} fill sizes="(max-width: 1024px) 100vw, 560px" loading="lazy" className="img-zoom object-cover transition-transform duration-700 group-hover:scale-105" />
                  </span>
                  <span className="chip absolute left-4 top-4 rounded-full bg-[#b98a2f] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">Featured guide</span>
                  <span className="chip absolute bottom-4 right-4 rounded-full bg-[#0d1b2a]/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur">
                    {hero.country} · {hero.readingMinutes} min read
                  </span>
                </Link>
                <div className="p-5 min-[480px]:p-6">
                  <h2 className="font-display text-xl font-bold leading-snug min-[480px]:text-2xl">
                    <Link href={`/guides/${hero.slug}/`} className="transition-colors hover:text-[#b98a2f]">{hero.title}</Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5b6b7a]">{hero.excerpt}</p>
                </div>
              </article>
            )}
          </div>
          <div className="mt-10 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#d9b45b]">
            <span className="scroll-cue inline-grid h-9 w-6 place-items-start justify-center rounded-full border border-white/40 pt-1.5" aria-hidden="true"><span className="h-2 w-1 rounded-full bg-[#d9b45b]" /></span>
            <Link href="#featured" className="inline-flex min-h-11 items-center hover:text-white">Scroll to featured guides</Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 border-t border-white/15 pt-8 md:mt-10 md:grid-cols-4 md:gap-6">
            <Counter value={categories.length} label="Topic hubs" />
            <Counter value={subTotal} label="Subtopics mapped" />
            <Counter value={countries.length} label="Country ecosystems" />
            <Counter value={calculatorList.length} label="Working calculators" />
          </div>
        </div>
      </section>

      {/* 4 Trending topics marquee */}
      <section aria-label="Trending topics" className="ticker overflow-hidden border-b border-[#e5ddcb] bg-[#f7f2e9] py-3">
        <div className="marquee-track ticker-track flex w-max items-center">
          {[...trending, ...trending].map((t, i) => (
            <Link
              key={i}
              href={`/search/?q=${encodeURIComponent(t)}`}
              aria-hidden={i >= trending.length || undefined}
              tabIndex={i >= trending.length ? -1 : undefined}
              className="mr-10 whitespace-nowrap text-sm font-semibold transition-colors hover:text-[#b98a2f]"
            >
              <span className="mr-2 text-[#b98a2f]" aria-hidden="true">◆</span>
              {t}
            </Link>
          ))}
        </div>
      </section>

      {/* 5 Featured guides: lead card plus supporting grid */}
      <section id="featured" className="wrap section-pad scroll-mt-24 py-14">
        <Reveal>
          <SectionHead kicker="Published today" title="Latest guides" href="/resources/" linkLabel="All guides" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredRow.map((a, i) => (
              <div key={a.slug} className={i === 0 ? "md:col-span-2 lg:row-span-1" : ""}>
                <ArticleCard a={a} imageIndex={i + 1} large={i === 0} />
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 6 Country exploration */}
      <section id="countries" className="scroll-mt-24 bg-[#0d1b2a] text-white">
        <div className="wrap section-pad py-14">
          <Reveal>
            <SectionHead kicker="Four country ecosystems" title="Explore by country" dark />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {countries.map((c) => (
                <CountryCard key={c.slug} c={c} />
              ))}
            </div>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#a9bccd]">
              Rules are never blended across borders. A guide labelled United Kingdom states which nation it covers, and a Canada guide separates federal mortgage rules from provincial tax and tenancy law.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 7 Category explorer */}
      <section id="categories" className="wrap section-pad scroll-mt-24 py-14">
        <Reveal>
          <SectionHead kicker="Complete taxonomy" title="Explore by category" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <CategoryCard key={c.slug} c={c} compact />
            ))}
          </div>
        </Reveal>
      </section>

      {/* 8 Latest news, 9 Buying, 10 Selling, 11 Investing, 12 Mortgages,
          13 Market insights, 14 Commercial, 15 Management, 16 Improvement */}
      <GuideSection kicker="Latest property news" title="News, with context" slug="news" variant="rows" />
      <GuideSection kicker="Buying property guides" title="Buy with a plan" slug="buying" variant="lead" />
      <GuideSection kicker="Selling property guides" title="Sell for net proceeds" slug="selling" variant="offset" />
      <GuideSection kicker="Real estate investment" title="Invest by arithmetic" slug="investing" variant="dark" />
      <GuideSection kicker="Mortgages and financing" title="Borrow with eyes open" slug="mortgages" variant="split" />
      <GuideSection kicker="Property market insights" title="Read the data properly" slug="market-insights" variant="numbers" />
      <GuideSection kicker="Commercial real estate" title="Beyond residential" slug="commercial-real-estate" variant="banner" />
      <GuideSection kicker="Property management" title="Manage like a system" slug="property-management" variant="checklist" />
      <GuideSection kicker="Home improvement and architecture" title="Improve and design" slug="home-improvement" variant="collage" />

      {/* 17 Ultimate guides */}
      <section className="wrap section-pad py-12">
        <Reveal>
          <div className="relative grid overflow-hidden rounded-3xl bg-[#0d1b2a] text-white lg:grid-cols-2">
            <div className="relative min-h-72">
              <Image src={guideImageForIndex(4).src} alt={guideImageForIndex(4).alt} fill sizes="(max-width: 1024px) 100vw, 640px" loading="lazy" className="object-cover" />
              <span className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0d1b2a]/70 lg:bg-gradient-to-r" aria-hidden="true" />
              <div className="absolute bottom-4 left-4 flex gap-3">
                {[5, 6].map((i) => (
                  <span key={i} className="relative hidden aspect-[4/3] w-28 overflow-hidden rounded-xl border-2 border-white/60 shadow-xl sm:block">
                    <Image src={guideImageForIndex(i).src} alt={guideImageForIndex(i).alt} fill sizes="112px" loading="lazy" className="object-cover" />
                  </span>
                ))}
              </div>
            </div>
            <div className="p-6 sm:p-8 md:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9b45b]">Ultimate guides</p>
              <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">Start-to-finish playbooks, not listicles</h2>
              <p className="mt-3 leading-relaxed text-[#c8d6e4]">
                Our longest guides walk a whole journey in order: first purchase, first rental property, first sale. Each ends with a checklist you can actually use.
              </p>
              <ul className="mt-6 space-y-3">
                {ultimate.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/guides/${a.slug}/`} className="group flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/10 px-5 py-4 font-semibold backdrop-blur transition hover:bg-white/20">
                      <span className="min-w-0">
                        {a.title}
                        <span className="mt-0.5 block text-xs font-medium text-[#a9bccd]">{a.country} · {a.readingMinutes} min read</span>
                      </span>
                      <span aria-hidden="true" className="shrink-0 text-[#d9b45b] transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/resources/" className="btn-primary mt-6 inline-block rounded-xl bg-[#b98a2f] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#d9b45b] hover:text-[#0d1b2a]">
                Browse all guides
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 18 Calculators */}
      <section id="calculators" className="wrap section-pad scroll-mt-24 py-12">
        <Reveal>
          <SectionHead kicker="Interactive tools" title="Real estate calculators" href="/calculators/" linkLabel="All calculators" />
          <div className="grid items-stretch gap-8 lg:grid-cols-[1fr_1.4fr]">
            <Link href="/calculators/" className="group relative block min-h-72 overflow-hidden rounded-3xl" aria-label="All real estate calculators">
              <Image src={sectionImages.calculators.src} alt={sectionImages.calculators.alt} fill sizes="(max-width: 1024px) 100vw, 520px" loading="lazy" className="img-zoom object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-[#0d1b2a]/90 via-[#0d1b2a]/20 to-transparent" aria-hidden="true" />
              <span className="absolute inset-x-0 bottom-0 z-10 p-6 text-white">
                <span className="chip inline-block rounded-full bg-[#b98a2f] px-3 py-1 text-[11px] font-bold uppercase tracking-wider">{calculatorList.length} working tools</span>
                <span className="font-display mt-3 block text-2xl font-bold">Formulas shown. Rates entered by you.</span>
                <span className="mt-1 block text-sm text-[#c8d6e4]">No assumed market rate, no invented tax band.</span>
              </span>
            </Link>
            <div className="grid gap-4 sm:grid-cols-2">
              {calculatorList.slice(0, 8).map((c) => (
                <Link key={c.slug} href={`/calculators/${c.slug}/`} className="card card-hover group block rounded-2xl border border-[#e5ddcb] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-2xl text-[#b98a2f]" aria-hidden="true">∑</span>
                    <span className="chip rounded-full bg-[#f7f2e9] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#5b6b7a]">{c.group}</span>
                  </span>
                  <span className="font-display mt-2 block text-lg font-bold leading-snug group-hover:text-[#b98a2f]">{c.name}</span>
                  <span className="mt-1 block text-sm text-[#5b6b7a]">{c.blurb}</span>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 19 Research and 20 Glossary highlights */}
      <section className="wrap section-pad grid gap-10 py-12 lg:grid-cols-2">
        <Reveal>
          <SectionHead kicker="Latest market research" title="Research with receipts" href="/research/" linkLabel="Research hub" />
          <Link href="/research/" className="group relative block overflow-hidden rounded-3xl" aria-label="How our research works">
            <span className="relative block aspect-[16/9] w-full">
              <Image src={sectionImages.research.src} alt={sectionImages.research.alt} fill sizes="(max-width: 1024px) 100vw, 600px" loading="lazy" className="img-zoom object-cover transition-transform duration-700 group-hover:scale-105" />
            </span>
            <span className="absolute inset-0 bg-gradient-to-t from-[#0d1b2a]/90 via-transparent to-transparent" aria-hidden="true" />
            <span className="absolute inset-x-0 bottom-0 z-10 p-6 text-white">
              <span className="block leading-relaxed text-[#e8eef4]">
                Every research piece states its question, methodology, data source, collection date, geography and limitations. No figure we cannot source, no forecast dressed up as a fact.
              </span>
              <span className="mt-3 block font-semibold text-[#d9b45b]">How our research works →</span>
            </span>
          </Link>
        </Reveal>
        <Reveal>
          <div id="glossary" className="scroll-mt-24">
            <SectionHead kicker="Popular glossary terms" title="Property words, plainly defined" href="/glossary/" linkLabel="Full glossary" />
            <div className="relative mb-5 overflow-hidden rounded-3xl">
              <span className="relative block aspect-[21/9] w-full">
                <Image src={sectionImages.glossary.src} alt={sectionImages.glossary.alt} fill sizes="(max-width: 1024px) 100vw, 600px" loading="lazy" className="object-cover" />
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a]/80 to-transparent" aria-hidden="true" />
              <span className="absolute bottom-4 left-5 z-10 text-white">
                <span className="font-display block text-3xl font-bold">{glossary.length} terms</span>
                <span className="text-sm text-[#c8d6e4]">Each with an example and country context.</span>
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {glossary.map((g) => (
                <Link key={g.slug} href={`/glossary/${g.slug}/`} className="chip rounded-full border border-[#e5ddcb] bg-white px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-[#b98a2f]">
                  {g.term}
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 21 Contributors and editorial trust, 22 Editor picks (no read-count data is published) */}
      <section className="bg-[#f7f2e9]">
        <div className="wrap section-pad grid gap-12 py-14 lg:grid-cols-2">
          <Reveal>
            <SectionHead kicker="Expert contributors" title="Transparent authorship" href="/authors/" linkLabel="Authors and standards" />
            <p className="leading-relaxed text-[#24344a]">
              Guides carry a transparent editorial byline. We do not invent author credentials or expert endorsements: contributor profiles appear only with verified experience, and legal, tax and mortgage content is labelled educational with official sources cited.
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                { title: "Jurisdiction first", body: "Every rule is labelled by country, and by state, province or nation where that level decides." },
                { title: "Sources cited", body: "Official sources are linked in the guide. Worked examples say they are examples." },
                { title: "Corrections open", body: "Found an error? Tell us and we correct it under our published corrections policy." },
              ].map((p) => (
                <li key={p.title} className="rounded-2xl border border-[#e5ddcb] bg-white p-5">
                  <p className="font-display text-lg font-bold">{p.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5b6b7a]">{p.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              <Link href="/editorial-policy/" className="text-[#0f766e] hover:underline">Editorial policy</Link>
              <Link href="/corrections-policy/" className="text-[#0f766e] hover:underline">Corrections policy</Link>
              <Link href="/about/" className="text-[#0f766e] hover:underline">About the publication</Link>
            </p>
          </Reveal>
          <Reveal>
            <SectionHead kicker="Editor picks" title="Start here: the shortlist" href="/resources/" linkLabel="All guides" />
            <p className="-mt-3 mb-5 text-sm text-[#5b6b7a]">Chosen by our editors as the best first reads. We do not publish read counts we cannot verify.</p>
            <ol className="space-y-3">
              {editorPicks.map((a, i) => {
                const img = guideImageForIndex(i + 3);
                return (
                  <li key={a.slug}>
                    <Link href={`/guides/${a.slug}/`} className="group flex items-center gap-4 rounded-2xl border border-[#e5ddcb] bg-white p-3 transition duration-300 hover:-translate-y-0.5 hover:border-[#b98a2f] hover:shadow-lg">
                      <span className="font-display w-8 shrink-0 text-center text-3xl font-bold text-[#d9b45b]">{i + 1}</span>
                      <span className="relative block aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-xl">
                        <Image src={img.src} alt={img.alt} fill sizes="80px" loading="lazy" className="img-zoom object-cover transition-transform duration-700 group-hover:scale-105" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#b98a2f]">{a.country} · {a.readingMinutes} min read</span>
                        <span className="font-display mt-0.5 block font-bold leading-snug group-hover:text-[#b98a2f]">{a.title}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* 23 Newsletter */}
      <section className="wrap section-pad py-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl text-white">
            <Image src={sectionImages.newsletter.src} alt={sectionImages.newsletter.alt} fill sizes="(max-width: 1280px) 100vw, 1280px" loading="lazy" className="object-cover" />
            <span className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a]/95 via-[#0d1b2a]/80 to-[#0d1b2a]/35" aria-hidden="true" />
            <div className="relative z-10 grid gap-8 p-6 sm:p-8 md:p-12 lg:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9b45b]">Weekly briefing</p>
                <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">One email. Your country. No hype.</h2>
                <p className="mt-3 max-w-md leading-relaxed text-[#c8d6e4]">
                  Choose a country edition and topics. Consent-based, unsubscribe in one click, and we never sell subscriber data.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-[#c8d6e4]">
                  <li>◆ Country-labelled guides and news context</li>
                  <li>◆ New calculators and glossary terms as they publish</li>
                  <li>◆ Corrections and updates to guides you have read</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-white p-6 text-[#0d1b2a] shadow-2xl">
                <NewsletterForm />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 24 Final call to action (25 footer is global) */}
      <section className="relative overflow-hidden bg-[#0d1b2a] text-white">
        <Image src={heroImage.src} alt={heroImage.alt} fill sizes="100vw" loading="lazy" className="object-cover opacity-30" />
        <span className="absolute inset-0 bg-gradient-to-b from-[#0d1b2a]/70 via-[#0d1b2a]/60 to-[#0d1b2a]" aria-hidden="true" />
        <div className="wrap section-pad relative z-10 py-16 text-center">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9b45b]">Wherever you are buying, selling or renting</p>
            <h2 className="font-display mx-auto mt-3 max-w-3xl text-3xl font-bold leading-tight md:text-5xl">
              Make the next property decision with <span className="shine-text gold-text">the full picture.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-[#c8d6e4]">
              Start with your country hub, read the guide for your situation, then run your own numbers. Every step is labelled by jurisdiction.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {countries.map((c) => (
                <Link key={c.slug} href={`/${c.slug}/`} className="chip rounded-full border border-white/30 bg-white/10 px-5 py-2.5 font-semibold backdrop-blur transition hover:-translate-y-0.5 hover:border-[#d9b45b] hover:text-[#d9b45b]">
                  {c.name} hub
                </Link>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/resources/" className="btn-primary rounded-xl bg-[#b98a2f] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#d9b45b] hover:text-[#0d1b2a]">
                Browse all {all.length} guides
              </Link>
              <Link href="/calculators/" className="btn-ghost rounded-xl border border-white/40 px-6 py-3 font-semibold transition-colors hover:border-[#d9b45b] hover:text-[#d9b45b]">
                Open the calculators
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "CollectionPage", name: `${brand.name} homepage`, url: brand.url })} />
    </>
  );
}
