import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/data/articles";
import { categoryBySlug, type Category } from "@/data/taxonomy";
import type { Country } from "@/data/countries";
import { articleImageFor, categoryImages, countryImages, heroImage } from "@/data/images";

/** Deterministic guide-pool index from a slug, so a guide keeps its image everywhere. */
export function guideIndexForSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h;
}

function Shine() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
    />
  );
}

export function Thumb({ color, label, tall = false }: { color: string; label: string; tall?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${tall ? "h-64" : "h-40"}`} style={{ background: `linear-gradient(140deg, ${color}, #0d1b2a)` }} aria-hidden="true">
      <svg viewBox="0 0 400 200" className="thumb absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice">
        {[10, 70, 130, 200, 265, 330].map((x, i) => (
          <g key={x}>
            <rect x={x} y={200 - (70 + (i % 3) * 45)} width="52" height={70 + (i % 3) * 45} fill="rgba(255,255,255,0.14)" />
            {[0, 1, 2, 3].map((r) => (
              <rect key={r} x={x + 10 + (r % 2) * 20} y={200 - (70 + (i % 3) * 45) + 14 + r * 24} width="9" height="12" fill="rgba(243,223,160,0.85)" />
            ))}
          </g>
        ))}
      </svg>
      <span className="absolute bottom-3 left-3 text-xs font-bold uppercase tracking-widest text-white/90">{label}</span>
    </div>
  );
}

export function ArticleCard({
  a,
  imageIndex,
  priority = false,
  large = false,
}: {
  a: Article;
  /** Explicit guide-pool index; pass consecutive values in a row to avoid adjacent repeats. */
  imageIndex?: number;
  priority?: boolean;
  large?: boolean;
}) {
  const cat = categoryBySlug(a.categorySlug);
  void imageIndex; // positional pool images mismatched topics; mapping is per-article now
  const img = articleImageFor(a);
  return (
    <article className="card card-hover group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#e5ddcb] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(13,27,42,0.35)]">
      <Link href={`/guides/${a.slug}/`} className="relative block shrink-0 overflow-hidden" aria-label={a.title}>
        <div className={`relative w-full ${large ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes={large ? "(max-width: 768px) 100vw, 640px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className="img-zoom object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
        <Shine />
        <span className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0d1b2a]/70 to-transparent" aria-hidden="true" />
        {cat && (
          <span className="chip absolute left-3 top-3 z-20 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 truncate rounded-full bg-[#0d1b2a]/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur">
            <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: cat.color }} aria-hidden="true" />
            <span className="truncate">{cat.name}</span>
          </span>
        )}
        <span className="chip absolute bottom-3 left-3 z-20 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0d1b2a] backdrop-blur">
          {a.country}
        </span>
        <span className="chip absolute bottom-3 right-3 z-20 rounded-full bg-[#b98a2f] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
          {a.readingMinutes} min read
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#b98a2f]">
          {a.subcategory} · Jurisdiction: {a.country}
        </p>
        <h3 className={`font-display font-bold leading-snug ${large ? "text-2xl md:text-3xl" : "text-xl"}`}>
          <Link href={`/guides/${a.slug}/`} className="transition-colors hover:text-[#b98a2f]">
            {a.title}
          </Link>
        </h3>
        <p className="flex-1 text-sm leading-relaxed text-[#5b6b7a]">{a.excerpt}</p>
        <Link href={`/guides/${a.slug}/`} className="mt-1 text-sm font-semibold text-[#0f766e] hover:underline">
          Read the guide <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </article>
  );
}

export function CategoryCard({ c, compact = false }: { c: Category; compact?: boolean }) {
  const img = categoryImages[c.slug] ?? heroImage;
  return (
    <Link
      href={`/${c.slug}/`}
      className="card card-hover group block h-full min-w-0 overflow-hidden rounded-2xl border border-[#e5ddcb] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(13,27,42,0.35)]"
    >
      <span className="relative block overflow-hidden">
        <span className={`relative block w-full ${compact ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
            loading="lazy"
            className="img-zoom object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </span>
        <Shine />
        <span className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0d1b2a]/70 to-transparent" aria-hidden="true" />
        <span className="chip absolute bottom-3 left-3 z-20 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0d1b2a] backdrop-blur">
          {c.subcategories.length} subtopics
        </span>
        <span className="absolute bottom-0 left-0 z-20 h-1.5 w-full" style={{ background: c.color }} aria-hidden="true" />
      </span>
      <span className={`block ${compact ? "p-4" : "p-5"}`}>
        <span className="font-display block text-lg font-bold leading-snug transition-colors group-hover:text-[#b98a2f]">{c.name}</span>
        {!compact && <span className="mt-1.5 line-clamp-2 block text-sm leading-relaxed text-[#5b6b7a]">{c.intro}</span>}
        <span className="mt-2 block text-sm font-semibold text-[#0f766e]">
          Explore hub <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
        </span>
      </span>
    </Link>
  );
}

export function CountryCard({ c }: { c: Country }) {
  const img = countryImages[c.slug] ?? heroImage;
  return (
    <Link
      href={`/${c.slug}/`}
      className="card card-hover group relative block h-full min-h-[22rem] min-w-0 overflow-hidden rounded-3xl border border-white/15 text-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_56px_-20px_rgba(0,0,0,0.6)]"
    >
      <Image
        src={img.src}
        alt={img.alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
        loading="lazy"
        className="img-zoom object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <Shine />
      <span className="absolute inset-0 bg-gradient-to-t from-[#0d1b2a] via-[#0d1b2a]/45 to-transparent" aria-hidden="true" />
      <span className="relative z-20 flex h-full flex-col justify-end p-6">
        <span className="font-display text-5xl font-bold text-white/25 transition-colors duration-300 group-hover:text-[#d9b45b]/50">{c.short}</span>
        <span className="font-display mt-1 block text-2xl font-bold">{c.name}</span>
        <span className="mt-2 block text-sm leading-relaxed text-[#c8d6e4]">{c.keyTopics.slice(0, 3).join(" · ")}</span>
        <span className="mt-4 block text-sm font-semibold text-[#d9b45b]">
          {c.regions.length} {c.regionLabel.toLowerCase()} · {c.cities.length} city hubs{" "}
          <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
        </span>
      </span>
    </Link>
  );
}

export function SectionHead({
  kicker,
  title,
  href,
  linkLabel,
  dark = false,
}: {
  kicker: string;
  title: string;
  href?: string;
  linkLabel?: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b98a2f]">{kicker}</p>
        <h2 className={`font-display mt-1 text-3xl font-bold md:text-4xl ${dark ? "text-white" : ""}`}>{title}</h2>
      </div>
      {href && (
        <Link href={href} className={`shrink-0 text-sm font-semibold hover:underline ${dark ? "text-[#d9b45b]" : "text-[#0f766e]"}`}>
          {linkLabel || "View all"} →
        </Link>
      )}
    </div>
  );
}

export function Breadcrumbs({ items, dark = false }: { items: { name: string; href?: string }[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-sm ${dark ? "text-[#a9bccd]" : "text-[#5b6b7a]"}`}>
      {items.map((it, i) => (
        <span key={i} className="flex min-w-0 items-center gap-1.5">
          {i > 0 && <span aria-hidden="true">/</span>}
          {it.href ? (
            <Link href={it.href} className="font-medium transition-colors hover:text-[#b98a2f]">
              {it.name}
            </Link>
          ) : (
            <span aria-current="page" className={`break-words font-semibold ${dark ? "text-white" : "text-[#0d1b2a]"}`}>
              {it.name}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
