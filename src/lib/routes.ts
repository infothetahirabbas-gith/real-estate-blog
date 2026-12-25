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
  const places = countries.flatMap((c) => [
    `/${c.slug}/`, `/${c.slug}/${c.regionPath}/`, `/${c.slug}/cities/`,
    ...c.regions.map((r) => `/${c.slug}/${c.regionPath}/${r.slug}/`),
    ...c.cities.map((x) => `/${c.slug}/cities/${x.slug}/`),
  ]);
  const guides = allArticles().map((a) => `/guides/${a.slug}/`);
  const tools = [...calculatorList.map((c) => `/calculators/${c.slug}/`), ...glossary.map((g) => `/glossary/${g.slug}/`)];
  return { pages, categories: cats, countries: places, guides, tools };
}
