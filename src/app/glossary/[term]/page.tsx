import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { glossary } from "@/data/glossary";
import { pageMeta, jsonLd, breadcrumbLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Cards";
import { brand } from "@/config/brand";
type Props = { params: Promise<{ term: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { term } = await params; const g = glossary.find((x) => x.slug === term);
  if (!g) return pageMeta("Term Not Found", "This glossary term does not exist.", `/glossary/${term}/`, { noindex: true });
  return pageMeta(`What Is ${g.term}?`, g.definition.slice(0, 155), `/glossary/${term}/`);
}
export default async function TermPage({ params }: Props) {
  const { term } = await params; const g = glossary.find((x) => x.slug === term);
  if (!g) notFound();
  const related = glossary.filter((x) => g.related.includes(x.slug));
  return (
    <div className="wrap py-10 max-w-3xl">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Glossary", href: "/glossary/" }, { name: g.term }]} />
      <h1 className="font-display text-4xl md:text-5xl font-bold mt-6">{g.term}</h1>
      <p className="mt-5 text-xl leading-relaxed text-[#24344a] border-l-4 border-[#b98a2f] pl-5">{g.definition}</p>
      <div className="prose-body mt-8">
        <h2>How it works</h2><p>{g.explanation}</p>
        <h2>Example</h2><p>{g.example}</p>
        <h2>Country context</h2><p>{g.countryContext}</p>
      </div>
      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold">Related terms</h2>
          <div className="flex flex-wrap gap-2 mt-4">
            {related.map((r) => <Link key={r.slug} href={`/glossary/${r.slug}/`} className="bg-white border border-[#e5ddcb] rounded-full px-4 py-2 text-sm font-semibold hover:border-[#b98a2f]">{r.term}</Link>)}
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "DefinedTerm", name: g.term, description: g.definition, url: `${brand.url}/glossary/${g.slug}/`, inDefinedTermSet: `${brand.url}/glossary/` })} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, { name: "Glossary", path: "/glossary/" }, { name: g.term, path: `/glossary/${g.slug}/` }]))} />
    </div>
  );
}
