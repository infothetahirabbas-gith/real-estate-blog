import Link from "next/link";
import type { Metadata } from "next";
import { allArticles } from "@/lib/content";
import { categories } from "@/data/taxonomy";
import { countries } from "@/data/countries";
import { glossary } from "@/data/glossary";
import { calculatorList } from "@/data/calculators";
import { pageMeta } from "@/lib/seo";
import { ArticleCard, Breadcrumbs } from "@/components/Cards";
export const dynamic = "force-dynamic";
export async function generateMetadata({ searchParams }: { searchParams: Promise<{ q?: string }> }): Promise<Metadata> {
  const { q } = await searchParams;
  return pageMeta(q ? `Search: ${q}` : "Search", "Search guides, categories, countries, glossary terms and calculators.", "/search/", { noindex: true });
}
export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; country?: string }> }) {
  const { q = "", country = "" } = await searchParams;
  const needle = q.trim().toLowerCase();
  const match = (s: string) => !needle || s.toLowerCase().includes(needle);
  const guides = allArticles().filter((a) => match(`${a.title} ${a.excerpt} ${a.subcategory} ${a.country}`) && (!country || a.country === country || a.country === "Global"));
  const cats = categories.filter((c) => match(c.name) || c.subcategories.some((s) => match(s.name)));
  const terms = glossary.filter((g) => match(`${g.term} ${g.definition}`));
  const calcs = calculatorList.filter((c) => match(`${c.name} ${c.blurb}`));
  const places = countries.flatMap((c) => [
    ...(match(c.name) ? [{ name: `${c.name} hub`, href: `/${c.slug}/` }] : []),
    ...c.cities.filter((x) => match(x.name)).map((x) => ({ name: `${x.name}, ${c.name}`, href: `/${c.slug}/cities/${x.slug}/` })),
    ...c.regions.filter((x) => match(x.name)).map((x) => ({ name: `${x.name}, ${c.name}`, href: `/${c.slug}/${c.regionPath}/${x.slug}/` })),
  ]);
  const total = guides.length + cats.length + terms.length + calcs.length + places.length;
  return (
    <div className="wrap py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Search" }]} />
      <h1 className="font-display text-4xl md:text-5xl font-bold mt-6">Search</h1>
      <form action="/search/" className="mt-7 flex flex-wrap gap-3 max-w-3xl">
        <label className="sr-only" htmlFor="q">Search query</label>
        <input id="q" name="q" defaultValue={q} placeholder="Try: stamp duty, rental yield, conveyancing" className="flex-1 min-w-56 rounded-xl border border-[#e5ddcb] bg-white px-4 py-3" />
        <label className="sr-only" htmlFor="country">Country filter</label>
        <select id="country" name="country" defaultValue={country} className="rounded-xl border border-[#e5ddcb] bg-white px-3 py-3">
          <option value="">All countries</option><option>United States</option><option>United Kingdom</option><option>Canada</option><option>Australia</option><option>Global</option>
        </select>
        <button className="bg-[#b98a2f] hover:bg-[#9a7424] text-white font-semibold px-6 py-3 rounded-xl">Search</button>
      </form>
      <p className="mt-5 text-sm text-[#5b6b7a]" role="status">{needle ? `${total} results for "${q}"` : "Popular: first-time buyers, mortgage pre-approval, freehold, rental yield, stamp duty."}</p>
      {needle && total === 0 && (
        <div className="mt-8 rounded-2xl border border-[#e5ddcb] bg-[#f7f2e9] p-6 max-w-2xl">
          <h2 className="font-display text-2xl font-bold">No results yet</h2>
          <p className="mt-2 text-[#24344a]">Try a shorter term, or browse the <Link href="/resources/" className="font-semibold text-[#0f766e] hover:underline">guide library</Link>, <Link href="/glossary/" className="font-semibold text-[#0f766e] hover:underline">glossary</Link> and <Link href="/calculators/" className="font-semibold text-[#0f766e] hover:underline">calculators</Link>.</p>
        </div>
      )}
      {places.length > 0 && needle && (
        <section className="mt-10"><h2 className="font-display text-2xl font-bold mb-4">Places</h2>
          <div className="flex flex-wrap gap-2">{places.map((p) => <Link key={p.href} href={p.href} className="bg-white border border-[#e5ddcb] rounded-full px-4 py-2 text-sm font-semibold hover:border-[#b98a2f]">{p.name}</Link>)}</div></section>
      )}
      {cats.length > 0 && needle && (
        <section className="mt-10"><h2 className="font-display text-2xl font-bold mb-4">Topics</h2>
          <div className="flex flex-wrap gap-2">{cats.map((c) => <Link key={c.slug} href={`/${c.slug}/`} className="bg-white border border-[#e5ddcb] rounded-full px-4 py-2 text-sm font-semibold hover:border-[#b98a2f]">{c.name}</Link>)}</div></section>
      )}
      {terms.length > 0 && needle && (
        <section className="mt-10"><h2 className="font-display text-2xl font-bold mb-4">Glossary</h2>
          <div className="flex flex-wrap gap-2">{terms.map((g) => <Link key={g.slug} href={`/glossary/${g.slug}/`} className="bg-white border border-[#e5ddcb] rounded-full px-4 py-2 text-sm font-semibold hover:border-[#b98a2f]">{g.term}</Link>)}</div></section>
      )}
      {calcs.length > 0 && needle && (
        <section className="mt-10"><h2 className="font-display text-2xl font-bold mb-4">Calculators</h2>
          <div className="flex flex-wrap gap-2">{calcs.map((c) => <Link key={c.slug} href={`/calculators/${c.slug}/`} className="bg-white border border-[#e5ddcb] rounded-full px-4 py-2 text-sm font-semibold hover:border-[#b98a2f]">{c.name}</Link>)}</div></section>
      )}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold mb-5">{needle ? "Guides" : "All guides"}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{guides.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
      </section>
    </div>
  );
}
