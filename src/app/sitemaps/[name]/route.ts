import { brand } from "@/config/brand";
import { routeGroups } from "@/lib/routes";
import { allArticles } from "@/lib/content";
export const dynamic = "force-dynamic";
export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const groups = routeGroups() as Record<string, string[]>;
  const key = name.replace(/\.xml$/, "");
  const urls = groups[key];
  if (!urls) return new Response("Not found", { status: 404 });
  const dated = new Map(allArticles().map((a) => [`/guides/${a.slug}/`, a.updatedAt]));
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${brand.url}${u}</loc>${dated.has(u) ? `<lastmod>${dated.get(u)}</lastmod>` : ""}</url>`).join("\n")}\n</urlset>`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
