import { articles, type Article } from "@/data/articles";
import { publishedCmsArticles } from "@/lib/db";
export type { Article };
// Seed guides plus anything published through the CMS database.
export function allArticles(): Article[] {
  let cms: Article[] = [];
  try {
    cms = publishedCmsArticles().map((r) => ({
      slug: r.slug, title: r.title, categorySlug: r.category_slug,
      subcategory: r.subcategory, country: r.country, excerpt: r.excerpt,
      readingMinutes: 5, publishedAt: r.created_at.slice(0, 10), updatedAt: r.updated_at.slice(0, 10),
      sections: JSON.parse(r.body_json || "[]"), checklist: JSON.parse(r.checklist_json || "[]"),
      sources: [],
    }));
  } catch { cms = []; }
  const slugs = new Set(cms.map((a) => a.slug));
  return [...cms, ...articles.filter((a) => !slugs.has(a.slug))];
}
export const articleBySlug = (slug: string) => allArticles().find((a) => a.slug === slug);
export const byCategory = (slug: string) => allArticles().filter((a) => a.categorySlug === slug);
export const byCountry = (name: string) => allArticles().filter((a) => a.country === name || a.country === "Global");
