import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { articleBySlug, allArticles, byCategory } from "@/lib/content";
import { categoryBySlug } from "@/data/taxonomy";
import { countries } from "@/data/countries";
import { pageMeta, jsonLd, breadcrumbLd } from "@/lib/seo";
import { ArticleCard, Breadcrumbs } from "@/components/Cards";
import NewsletterForm from "@/components/NewsletterForm";
import Reveal from "@/components/Reveal";
import { brand } from "@/config/brand";
import { categoryImages, guideImageForIndex, heroImage, sectionImages } from "@/data/images";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const a = articleBySlug(slug);
  if (!a) return pageMeta("Guide Not Found", "This guide does not exist.", `/guides/${slug}/`, { noindex: true });
  const m = pageMeta(a.seoTitle ?? a.title, a.metaDescription ?? a.excerpt, `/guides/${slug}/`, { image: a.image });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: a.publishedAt, modifiedTime: a.updatedAt } };
}
export default async function GuidePage({ params }: Props) {
  const { slug } = await params; const a = articleBySlug(slug);
  if (!a) notFound();
  const cat = categoryBySlug(a.categorySlug);
  const all = allArticles(); const idx = all.findIndex((x) => x.slug === slug);
  const prev = all[idx - 1]; const next = all[idx + 1];
  const related = byCategory(a.categorySlug).filter((x) => x.slug !== slug).slice(0, 3);
  const heroImg = a.image ?? guideImageForIndex(idx);
  const catImg = (cat && categoryImages[cat.slug]) || heroImage;
  const countryHub = countries.find((c) => c.name === a.country);
  const shareUrl = encodeURIComponent(`${brand.url}/guides/${a.slug}/`);
  const shareText = encodeURIComponent(a.title);
  const shareLinks = [
    { label: "Share on X", href: `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}` },
    { label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}` },
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}` },
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${shareText}%20${shareUrl}` },
    { label: "Share by email", href: `mailto:?subject=${shareText}&body=${shareUrl}` },
  ];
  const tocId = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <article className="wrap py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, ...(cat ? [{ name: cat.name, href: `/${cat.slug}/` }] : []), { name: a.title }]} />
      <header className="mt-6 max-w-3xl">
        <p className="flex flex-wrap gap-2">
          {cat && (
            <Link href={`/${cat.slug}/`} className="chip inline-flex items-center gap-1.5 rounded-full bg-[#0d1b2a] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white transition hover:bg-[#b98a2f]">
              <span className="h-2 w-2 rounded-full" style={{ background: cat.color }} aria-hidden="true" />
              {cat.name}
            </Link>
          )}
          <span className="chip rounded-full border border-[#e5ddcb] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#5b6b7a]">{a.subcategory}</span>
          <span className="chip rounded-full bg-[#b98a2f] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">Jurisdiction: {a.country}</span>
          <span className="chip rounded-full border border-[#e5ddcb] bg-[#f7f2e9] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#5b6b7a]">{a.readingMinutes} min read</span>
        </p>
        <h1 className="font-display mt-4 text-4xl font-bold leading-tight md:text-5xl">{a.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-[#5b6b7a]">{a.excerpt}</p>
        {a.quickAnswer && (
          <div className="mt-5 rounded-2xl border-l-4 border-[#b98a2f] bg-[#f7f2e9] p-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b98a2f]">Quick answer</p>
            <p className="mt-2 leading-relaxed text-[#24344a]">{a.quickAnswer}</p>
          </div>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#e5ddcb] py-4 text-sm text-[#5b6b7a]">
          <span className="flex items-center gap-2.5">
            <span className="font-display grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0d1b2a] text-sm font-bold text-[#d9b45b]" aria-hidden="true">
              {brand.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
            </span>
            <span>
              By the <Link href="/authors/" className="font-semibold text-[#0d1b2a] hover:text-[#b98a2f]">{brand.name} Editorial Team</Link>
              <span className="block text-xs">Educational guide, official sources cited below</span>
            </span>
          </span>
          <span>Published {a.publishedAt}</span>
          <span>Updated {a.updatedAt}</span>
        </div>
      </header>

      <figure className="relative mt-8 max-w-4xl overflow-hidden rounded-3xl shadow-xl">
        <span className="relative block aspect-[16/9] w-full">
          <Image src={heroImg.src} alt={heroImg.alt} fill sizes="(max-width: 1024px) 100vw, 896px" priority className="kenburns object-cover" />
        </span>
        <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d1b2a]/80 to-transparent" aria-hidden="true" />
        <figcaption className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-center gap-2 p-5 text-sm text-white">
          <span className="chip rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur">{a.country}</span>
          {cat && <span className="chip rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur">{cat.name}</span>}
          <span className="hidden min-w-0 truncate text-[#c8d6e4] sm:block">{heroImg.alt}</span>
        </figcaption>
      </figure>

      <details className="mt-8 max-w-3xl rounded-2xl border border-[#e5ddcb] bg-white p-5 lg:hidden">
        <summary className="font-display cursor-pointer text-lg font-bold">In this guide</summary>
        <ul className="mt-3 space-y-2 text-sm">
          {a.sections.map((s) => (
            <li key={s.heading}>
              <a href={`#${tocId(s.heading)}`} className="font-medium hover:text-[#b98a2f]">{s.heading}</a>
            </li>
          ))}
          {a.checklist.length > 0 && (
            <li>
              <a href="#checklist" className="font-medium hover:text-[#b98a2f]">Checklist</a>
            </li>
          )}
        </ul>
      </details>

      <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1fr_300px]">
        <div className="prose-body min-w-0 max-w-3xl">
          {a.sections.map((s) => (
            <section key={s.heading} id={tocId(s.heading)} className="scroll-mt-28">
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {s.bullets && (
                <ul>
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {s.table && (
                <div className="my-6 overflow-x-auto rounded-2xl border border-[#e5ddcb]">
                  <table className="w-full min-w-[560px] border-collapse bg-white text-left text-sm">
                    <thead>
                      <tr className="bg-[#0d1b2a] text-white">
                        {s.table.headers.map((h) => (
                          <th key={h} scope="col" className="px-4 py-3 font-bold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((row, ri) => (
                        <tr key={ri} className={ri % 2 ? "bg-[#f7f2e9]" : "bg-white"}>
                          {row.map((cell, ci) => (
                            <td key={ci} className="border-t border-[#e5ddcb] px-4 py-3 align-top leading-relaxed">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
          {a.checklist.length > 0 && (
            <section id="checklist" className="mt-10 scroll-mt-28 overflow-hidden rounded-3xl border border-[#e5ddcb] bg-[#f7f2e9]">
              <div className="flex items-center gap-3 border-b border-[#e5ddcb] bg-white px-6 py-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0f766e] font-bold text-white" aria-hidden="true">✓</span>
                <h2 style={{ margin: 0 }}>Checklist</h2>
              </div>
              <div className="grid gap-3 p-6">
                {a.checklist.map((c, i) => (
                  <div key={c} className="flex items-start gap-3 rounded-xl border border-[#e5ddcb] bg-white p-4">
                    <span className="font-display shrink-0 text-lg font-bold text-[#d9b45b]" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <span className="leading-relaxed text-[#24344a]">{c}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
          {a.faqs && a.faqs.length > 0 && (
            <section className="mt-10 scroll-mt-28" id="faqs">
              <h2>Frequently asked questions</h2>
              <div className="grid gap-3">
                {a.faqs.map((f) => (
                  <details key={f.question} className="rounded-2xl border border-[#e5ddcb] bg-white p-5">
                    <summary className="font-display cursor-pointer text-lg font-bold">{f.question}</summary>
                    <p className="mt-3 leading-relaxed text-[#5b6b7a]">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
          {a.internalLinks && a.internalLinks.length > 0 && (
            <section className="mt-10 scroll-mt-28" id="keep-reading">
              <h2>Keep reading</h2>
              <ul>
                {a.internalLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="font-semibold text-[#0f766e] hover:underline">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {a.sources.length > 0 && (
            <section className="mt-10 scroll-mt-28" id="official-sources">
              <h2>Official sources</h2>
              <div className="grid gap-3">
                {a.sources.map((s) => (
                  <a
                    key={s.url}
                    href={s.url}
                    rel="noopener"
                    target="_blank"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-[#e5ddcb] bg-white p-4 font-semibold text-[#0f766e] transition hover:-translate-y-0.5 hover:border-[#b98a2f]"
                  >
                    <span className="min-w-0">{s.label}</span>
                    <span aria-hidden="true" className="shrink-0 transition-transform duration-300 group-hover:translate-x-1">↗</span>
                  </a>
                ))}
              </div>
            </section>
          )}
          <div className="mt-10 rounded-2xl border border-[#e5ddcb] bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b98a2f]">Share this guide</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {shareLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  rel="noopener"
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  className="chip rounded-full border border-[#e5ddcb] bg-[#f7f2e9] px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-[#b98a2f]"
                >
                  {s.label.replace("Share on ", "").replace("Share by ", "")}
                </a>
              ))}
            </div>
          </div>
          <p className="mt-10 border-t border-[#e5ddcb] pt-5 text-sm text-[#5b6b7a]">
            Editorial note: this guide is educational information labelled for {a.country}. It is not financial, legal or tax advice. Rules change, so confirm current requirements with official sources and qualified local professionals before acting. Found an error? <Link href="/contact/" className="font-semibold text-[#0f766e] hover:underline">Tell us</Link> and we will correct it under our <Link href="/corrections-policy/" className="font-semibold text-[#0f766e] hover:underline">corrections policy</Link>.
          </p>
          <nav aria-label="More guides" className="mt-8 grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link href={`/guides/${prev.slug}/`} className="group overflow-hidden rounded-2xl border border-[#e5ddcb] bg-white transition hover:-translate-y-0.5 hover:border-[#b98a2f] hover:shadow-lg">
                <span className="relative block aspect-[21/9] w-full overflow-hidden">
                  <Image src={(prev.image ?? guideImageForIndex(idx - 1)).src} alt={(prev.image ?? guideImageForIndex(idx - 1)).alt} fill sizes="(max-width: 640px) 100vw, 360px" loading="lazy" className="img-zoom object-cover transition-transform duration-700 group-hover:scale-105" />
                </span>
                <span className="block p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#b98a2f]">← Previous guide · {prev.country}</span>
                  <span className="font-display mt-1 block font-bold leading-snug group-hover:text-[#b98a2f]">{prev.title}</span>
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={`/guides/${next.slug}/`} className="group overflow-hidden rounded-2xl border border-[#e5ddcb] bg-white text-right transition hover:-translate-y-0.5 hover:border-[#b98a2f] hover:shadow-lg">
                <span className="relative block aspect-[21/9] w-full overflow-hidden">
                  <Image src={(next.image ?? guideImageForIndex(idx + 1)).src} alt={(next.image ?? guideImageForIndex(idx + 1)).alt} fill sizes="(max-width: 640px) 100vw, 360px" loading="lazy" className="img-zoom object-cover transition-transform duration-700 group-hover:scale-105" />
                </span>
                <span className="block p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#b98a2f]">Next guide · {next.country} →</span>
                  <span className="font-display mt-1 block font-bold leading-snug group-hover:text-[#b98a2f]">{next.title}</span>
                </span>
              </Link>
            )}
          </nav>
        </div>
        <aside className="min-w-0 space-y-6 lg:sticky lg:top-28">
          <nav aria-label="Table of contents" className="hidden rounded-2xl border border-[#e5ddcb] bg-white p-5 lg:block">
            <p className="font-display text-lg font-bold">In this guide</p>
            <ul className="mt-3 space-y-1 text-sm">
              {a.sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#${tocId(s.heading)}`} className="flex gap-2.5 rounded-lg px-2 py-1.5 font-medium transition hover:bg-[#f7f2e9] hover:text-[#b98a2f]">
                    <span className="shrink-0 font-bold text-[#d9b45b]">{String(i + 1).padStart(2, "0")}</span>
                    <span>{s.heading}</span>
                  </a>
                </li>
              ))}
              {a.checklist.length > 0 && (
                <li>
                  <a href="#checklist" className="flex gap-2.5 rounded-lg px-2 py-1.5 font-medium transition hover:bg-[#f7f2e9] hover:text-[#b98a2f]">
                    <span className="shrink-0 font-bold text-[#0f766e]">✓</span>
                    <span>Checklist</span>
                  </a>
                </li>
              )}
              {a.faqs && a.faqs.length > 0 && (
            <section className="mt-10 scroll-mt-28" id="faqs">
              <h2>Frequently asked questions</h2>
              <div className="grid gap-3">
                {a.faqs.map((f) => (
                  <details key={f.question} className="rounded-2xl border border-[#e5ddcb] bg-white p-5">
                    <summary className="font-display cursor-pointer text-lg font-bold">{f.question}</summary>
                    <p className="mt-3 leading-relaxed text-[#5b6b7a]">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
          {a.internalLinks && a.internalLinks.length > 0 && (
            <section className="mt-10 scroll-mt-28" id="keep-reading">
              <h2>Keep reading</h2>
              <ul>
                {a.internalLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="font-semibold text-[#0f766e] hover:underline">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {a.sources.length > 0 && (
                <li>
                  <a href="#official-sources" className="flex gap-2.5 rounded-lg px-2 py-1.5 font-medium transition hover:bg-[#f7f2e9] hover:text-[#b98a2f]">
                    <span className="shrink-0 font-bold text-[#0f766e]">↗</span>
                    <span>Official sources</span>
                  </a>
                </li>
              )}
            </ul>
          </nav>
          {cat && (
            <Link href={`/${cat.slug}/`} className="group relative block overflow-hidden rounded-2xl" aria-label={`${cat.name} hub`}>
              <span className="relative block aspect-[16/10] w-full">
                <Image src={catImg.src} alt={catImg.alt} fill sizes="300px" loading="lazy" className="img-zoom object-cover transition-transform duration-700 group-hover:scale-105" />
              </span>
              <span className="absolute inset-0 bg-gradient-to-t from-[#0d1b2a]/90 to-transparent" aria-hidden="true" />
              <span className="absolute inset-x-0 bottom-0 z-10 p-4 text-white">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#d9b45b]">Topic hub</span>
                <span className="font-display block text-xl font-bold">{cat.name} →</span>
              </span>
            </Link>
          )}
          <div className="relative overflow-hidden rounded-2xl bg-[#0d1b2a] p-5 text-white">
            <Image src={sectionImages.newsletter.src} alt={sectionImages.newsletter.alt} fill sizes="300px" loading="lazy" className="object-cover opacity-30" />
            <div className="relative z-10">
              <p className="font-display text-lg font-bold">Weekly briefing</p>
              <p className="mb-4 mt-1 text-sm text-[#c8d6e4]">Country-labelled guides, no hype.</p>
              <NewsletterForm compact />
            </div>
          </div>
          <div className="rounded-2xl border border-[#e5ddcb] bg-[#f7f2e9] p-5 text-sm">
            <p className="font-display text-lg font-bold">Keep going</p>
            <ul className="mt-3 space-y-2 font-semibold">
              <li><Link href="/calculators/" className="text-[#0f766e] hover:underline">Run your numbers →</Link></li>
              <li><Link href="/glossary/" className="text-[#0f766e] hover:underline">Glossary of property terms →</Link></li>
              {countryHub && (
                <li>
                  <Link href={`/${countryHub.slug}/`} className="text-[#0f766e] hover:underline">{countryHub.name} hub →</Link>
                </li>
              )}
              <li><Link href="/resources/" className="text-[#0f766e] hover:underline">All guides →</Link></li>
            </ul>
          </div>
        </aside>
      </div>

      <Reveal className="mt-16">
        <div className="relative overflow-hidden rounded-3xl text-white">
          <Image src={sectionImages.newsletter.src} alt={sectionImages.newsletter.alt} fill sizes="(max-width: 1280px) 100vw, 1280px" loading="lazy" className="object-cover" />
          <span className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a]/95 via-[#0d1b2a]/80 to-[#0d1b2a]/35" aria-hidden="true" />
          <div className="relative z-10 grid gap-8 p-6 sm:p-8 md:p-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9b45b]">Weekly briefing</p>
              <h2 className="font-display mt-2 text-3xl font-bold">Guides like this, labelled for your country</h2>
              <p className="mt-3 max-w-md leading-relaxed text-[#c8d6e4]">One email a week. Consent-based, unsubscribe in one click, and we never sell subscriber data.</p>
            </div>
            <div className="rounded-2xl bg-white p-5 text-[#0d1b2a] shadow-2xl">
              <NewsletterForm compact />
            </div>
          </div>
        </div>
      </Reveal>

      {related.length > 0 && (
        <Reveal className="mt-16">
          <section>
            <h2 className="font-display mb-6 text-3xl font-bold">Related guides</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <ArticleCard key={r.slug} a={r} imageIndex={idx + 1 + i} />
              ))}
            </div>
          </section>
        </Reveal>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.excerpt,
        datePublished: a.publishedAt, dateModified: a.updatedAt,
        author: { "@type": "Organization", name: `${brand.name} Editorial Team` },
        publisher: { "@type": "Organization", name: brand.name },
        mainEntityOfPage: `${brand.url}/guides/${a.slug}/`, image: a.image ? `${brand.url}${a.image.src}` : undefined,
      })} />
      {a.faqs && a.faqs.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org", "@type": "FAQPage",
          mainEntity: a.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
        })} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, ...(cat ? [{ name: cat.name, path: `/${cat.slug}/` }] : []), { name: a.title, path: `/guides/${a.slug}/` }]))} />
    </article>
  );
}
