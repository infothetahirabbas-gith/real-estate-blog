import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { articleBySlug, allArticles, byCategory } from "@/lib/content";
import { categoryBySlug } from "@/data/taxonomy";
import { pageMeta, jsonLd, breadcrumbLd } from "@/lib/seo";
import { ArticleCard, Breadcrumbs, Thumb } from "@/components/Cards";
import NewsletterForm from "@/components/NewsletterForm";
import { brand } from "@/config/brand";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const a = articleBySlug(slug);
  if (!a) return pageMeta("Guide Not Found", "This guide does not exist.", `/guides/${slug}/`, { noindex: true });
  const m = pageMeta(a.title, a.excerpt, `/guides/${slug}/`);
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: a.publishedAt, modifiedTime: a.updatedAt } };
}
export default async function GuidePage({ params }: Props) {
  const { slug } = await params; const a = articleBySlug(slug);
  if (!a) notFound();
  const cat = categoryBySlug(a.categorySlug);
  const all = allArticles(); const idx = all.findIndex((x) => x.slug === slug);
  const prev = all[idx - 1]; const next = all[idx + 1];
  const related = byCategory(a.categorySlug).filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <article className="wrap py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, ...(cat ? [{ name: cat.name, href: `/${cat.slug}/` }] : []), { name: a.title }]} />
      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b98a2f]">
          {cat?.name} · {a.subcategory} · Jurisdiction: {a.country}
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mt-3">{a.title}</h1>
        <p className="mt-4 text-lg text-[#5b6b7a] leading-relaxed">{a.excerpt}</p>
        <p className="mt-5 text-sm text-[#5b6b7a]">
          By the {brand.name} Editorial Team · Published {a.publishedAt} · Updated {a.updatedAt} · {a.readingMinutes} min read
        </p>
      </header>
      <div className="mt-8 rounded-3xl overflow-hidden max-w-4xl"><Thumb color={cat?.color || "#0d1b2a"} label={cat?.name || "Guide"} tall /></div>
      <div className="grid lg:grid-cols-[1fr_300px] gap-12 mt-10 items-start">
        <div className="prose-body max-w-3xl">
          {a.sections.map((s) => (
            <section key={s.heading} id={s.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
              {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
            </section>
          ))}
          {a.checklist.length > 0 && (
            <section className="rounded-2xl border border-[#e5ddcb] bg-[#f7f2e9] p-6 mt-10">
              <h2 className="!mt-0">Checklist</h2>
              <ul>{a.checklist.map((c) => <li key={c}>{c}</li>)}</ul>
            </section>
          )}
          {a.sources.length > 0 && (
            <section className="mt-10">
              <h2>Official sources</h2>
              <ul>{a.sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener" className="text-[#0f766e] font-semibold hover:underline">{s.label}</a></li>)}</ul>
            </section>
          )}
          <p className="text-sm text-[#5b6b7a] border-t border-[#e5ddcb] pt-5 mt-10">
            Editorial note: this guide is educational information labelled for {a.country}. It is not financial, legal or tax advice. Rules change, so confirm current requirements with official sources and qualified local professionals before acting. Found an error? <Link href="/contact/" className="font-semibold text-[#0f766e] hover:underline">Tell us</Link> and we will correct it under our <Link href="/corrections-policy/" className="font-semibold text-[#0f766e] hover:underline">corrections policy</Link>.
          </p>
          <div className="flex flex-wrap justify-between gap-4 mt-8 text-sm font-semibold">
            {prev ? <Link href={`/guides/${prev.slug}/`} className="text-[#0f766e] hover:underline">← Previous: {prev.title}</Link> : <span />}
            {next && <Link href={`/guides/${next.slug}/`} className="text-[#0f766e] hover:underline">Next: {next.title} →</Link>}
          </div>
        </div>
        <aside className="lg:sticky lg:top-32 space-y-6">
          <nav aria-label="Table of contents" className="rounded-2xl border border-[#e5ddcb] bg-white p-5">
            <p className="font-display text-lg font-bold">In this guide</p>
            <ul className="mt-3 space-y-2 text-sm">
              {a.sections.map((s) => (
                <li key={s.heading}><a href={`#${s.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="hover:text-[#b98a2f] font-medium">{s.heading}</a></li>
              ))}
            </ul>
          </nav>
          <div className="rounded-2xl bg-[#0d1b2a] text-white p-5">
            <p className="font-display text-lg font-bold">Weekly briefing</p>
            <p className="text-sm text-[#a9bccd] mt-1 mb-4">Country-labelled guides, no hype.</p>
            <NewsletterForm compact />
          </div>
          <p className="text-sm"><Link href="/calculators/" className="font-semibold text-[#0f766e] hover:underline">Run your numbers →</Link></p>
        </aside>
      </div>
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-3xl font-bold mb-6">Related guides</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{related.map((r) => <ArticleCard key={r.slug} a={r} />)}</div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.excerpt,
        datePublished: a.publishedAt, dateModified: a.updatedAt,
        author: { "@type": "Organization", name: `${brand.name} Editorial Team` },
        publisher: { "@type": "Organization", name: brand.name },
        mainEntityOfPage: `${brand.url}/guides/${a.slug}/`,
      })} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, ...(cat ? [{ name: cat.name, path: `/${cat.slug}/` }] : []), { name: a.title, path: `/guides/${a.slug}/` }]))} />
    </article>
  );
}
