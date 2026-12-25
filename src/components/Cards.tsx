import Link from "next/link";
import type { Article } from "@/data/articles";
import { categoryBySlug } from "@/data/taxonomy";
export function Thumb({ color, label, tall = false }: { color: string; label: string; tall?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${tall ? "h-64" : "h-40"}`} style={{ background: `linear-gradient(140deg, ${color}, #0d1b2a)` }} aria-hidden="true">
      <svg viewBox="0 0 400 200" className="thumb absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMax slice">
        {[10, 70, 130, 200, 265, 330].map((x, i) => (
          <g key={x}>
            <rect x={x} y={200 - (70 + (i % 3) * 45)} width="52" height={70 + (i % 3) * 45} fill="rgba(255,255,255,0.14)" />
            {[0, 1, 2, 3].map((r) => <rect key={r} x={x + 10 + (r % 2) * 20} y={200 - (70 + (i % 3) * 45) + 14 + r * 24} width="9" height="12" fill="rgba(243,223,160,0.85)" />)}
          </g>
        ))}
      </svg>
      <span className="absolute bottom-3 left-3 text-white/90 text-xs font-bold uppercase tracking-widest">{label}</span>
    </div>
  );
}
export function ArticleCard({ a }: { a: Article }) {
  const cat = categoryBySlug(a.categorySlug);
  return (
    <article className="card rounded-2xl border border-[#e5ddcb] bg-white overflow-hidden flex flex-col">
      <Link href={`/guides/${a.slug}/`}><Thumb color={cat?.color || "#0d1b2a"} label={cat?.name || a.categorySlug} /></Link>
      <div className="p-5 flex flex-col gap-2 flex-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[#b98a2f]">{a.country} · {a.readingMinutes} min read</p>
        <h3 className="font-display text-xl font-bold leading-snug"><Link href={`/guides/${a.slug}/`} className="hover:text-[#b98a2f]">{a.title}</Link></h3>
        <p className="text-sm text-[#5b6b7a] leading-relaxed flex-1">{a.excerpt}</p>
        <Link href={`/guides/${a.slug}/`} className="text-sm font-semibold text-[#0f766e] hover:underline">Read the guide →</Link>
      </div>
    </article>
  );
}
export function SectionHead({ kicker, title, href, linkLabel }: { kicker: string; title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 mb-7">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b98a2f]">{kicker}</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mt-1">{title}</h2>
      </div>
      {href && <Link href={href} className="font-semibold text-sm text-[#0f766e] hover:underline">{linkLabel || "View all"} →</Link>}
    </div>
  );
}
export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-[#5b6b7a] flex flex-wrap gap-1.5 items-center">
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <span aria-hidden="true">/</span>}
          {it.href ? <Link href={it.href} className="hover:text-[#b98a2f] font-medium">{it.name}</Link> : <span aria-current="page" className="text-[#0d1b2a] font-semibold">{it.name}</span>}
        </span>
      ))}
    </nav>
  );
}
