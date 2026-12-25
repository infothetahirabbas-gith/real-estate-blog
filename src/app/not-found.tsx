import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/taxonomy";
import { countries } from "@/data/countries";
import { allArticles } from "@/lib/content";
import { ArticleCard, CategoryCard, CountryCard } from "@/components/Cards";
import { heroImage } from "@/data/images";

export default function NotFound() {
  const featured = allArticles().filter((a) => a.featured).slice(0, 3);
  const picks = featured.length ? featured : allArticles().slice(0, 3);
  return (
    <div>
      <section className="relative overflow-hidden bg-[#0d1b2a] text-white">
        <Image src={heroImage.src} alt={heroImage.alt} fill sizes="100vw" priority className="kenburns object-cover" />
        <span className="absolute inset-0 bg-gradient-to-b from-[#0d1b2a]/80 via-[#0d1b2a]/65 to-[#0d1b2a]" aria-hidden="true" />
        <div className="wrap relative z-10 py-20 text-center md:py-24">
          <p className="floaty font-display text-[clamp(4.5rem,22vw,6rem)] font-bold leading-none md:text-9xl">
            <span className="shine-text gold-text">404</span>
          </p>
          <h1 className="rise font-display mt-5 text-3xl font-bold md:text-4xl">This page has moved out</h1>
          <p className="rise rise-1 mx-auto mt-3 max-w-xl leading-relaxed text-[#c8d6e4]">
            The address may be old, or the guide may still be in editorial production. The rest of the atlas is exactly where you left it.
          </p>
          <form action="/search/" className="rise rise-2 mx-auto mt-8 flex max-w-xl rounded-xl bg-white p-1.5 text-left shadow-2xl">
            <label className="sr-only" htmlFor="not-found-search">Search guides</label>
            <input id="not-found-search" name="q" placeholder="Search: stamp duty, rental yield, conveyancing..." className="min-w-0 flex-1 px-3 text-[#0d1b2a] outline-none" />
            <button className="shrink-0 rounded-lg bg-[#0d1b2a] px-5 py-2.5 font-semibold text-white hover:bg-[#13293f]">Search</button>
          </form>
          <div className="rise rise-3 mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-primary rounded-xl bg-[#b98a2f] px-6 py-3 font-semibold text-white transition hover:bg-[#d9b45b] hover:text-[#0d1b2a]">
              Go home
            </Link>
            <Link href="/resources/" className="btn-ghost rounded-xl border border-white/40 bg-white/10 px-6 py-3 font-semibold backdrop-blur transition hover:border-[#d9b45b] hover:text-[#d9b45b]">
              Guide library
            </Link>
            <Link href="/calculators/" className="btn-ghost rounded-xl border border-white/40 bg-white/10 px-6 py-3 font-semibold backdrop-blur transition hover:border-[#d9b45b] hover:text-[#d9b45b]">
              Calculators
            </Link>
            <Link href="/sitemap/" className="btn-ghost rounded-xl border border-white/40 bg-white/10 px-6 py-3 font-semibold backdrop-blur transition hover:border-[#d9b45b] hover:text-[#d9b45b]">
              Sitemap
            </Link>
          </div>
          <ul className="mt-9 flex flex-wrap justify-center gap-2" aria-label="Country hubs">
            {countries.map((c, i) => (
              <li key={c.slug} className="floaty" style={{ animationDelay: `${i * 0.8}s` }}>
                <Link href={`/${c.slug}/`} className="chip inline-block rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:border-[#d9b45b] hover:text-[#d9b45b]">
                  {c.name} hub
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="wrap py-14">
        <h2 className="font-display text-3xl font-bold">Start with an editor pick</h2>
        <p className="mt-2 text-[#5b6b7a]">Chosen by our editors as the best first reads while that page is missing.</p>
        <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {picks.map((a, i) => (
            <ArticleCard key={a.slug} a={a} imageIndex={i + 2} />
          ))}
        </div>
        <h2 className="font-display mt-14 text-3xl font-bold">Or browse by country and topic</h2>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {countries.map((c) => (
            <CountryCard key={c.slug} c={c} />
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.slice(0, 8).map((c) => (
            <CategoryCard key={c.slug} c={c} compact />
          ))}
        </div>
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
          <Link href="/glossary/" className="text-[#0f766e] hover:underline">Glossary →</Link>
          <Link href="/research/" className="text-[#0f766e] hover:underline">Research →</Link>
          <Link href="/contact/" className="text-[#0f766e] hover:underline">Report a broken link →</Link>
        </p>
      </div>
    </div>
  );
}
