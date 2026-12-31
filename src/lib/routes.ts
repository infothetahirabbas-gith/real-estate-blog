import { categories } from "@/data/taxonomy";
import { countries } from "@/data/countries";
import { corePages } from "@/data/pages";
import { glossary } from "@/data/glossary";
import { calculatorList } from "@/data/calculators";
import { allArticles } from "@/lib/content";
export function routeGroups() {
  const pages = ["/", "/contact/", "/sitemap/", "/calculators/", "/glossary/", ...corePages.map((p) => `/${p.slug}/`)];
  // Sitemap lists indexable URLs only: subcategory hubs join once a matching guide publishes.
  const guideSubs = new Set(allArticles().map((a) => `${a.categorySlug}/${a.subcategory.toLowerCase()}`));
  const cats = categories.flatMap((c) => [`/${c.slug}/`, ...c.subcategories.filter((s) => guideSubs.has(`${c.slug}/${s.name.toLowerCase()}`)).map((s) => `/${c.slug}/${s.slug}/`)]);
  // City/region place hubs are near-identical orientation pages: kept crawlable
  // for readers, noindex, and out of the sitemap until a unique local guide
  // publishes for that place. Only country hubs are indexable here.
  const places = countries.map((c) => `/${c.slug}/`);
  const guides = allArticles().map((a) => `/guides/${a.slug}/`);
  const tools = [...calculatorList.map((c) => `/calculators/${c.slug}/`), ...glossary.map((g) => `/glossary/${g.slug}/`)];
  return { pages, categories: cats, countries: places, guides, tools };
}
