import { brand } from "@/config/brand";
export function GET() {
  const names = ["pages", "categories", "countries", "guides", "tools"];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${names.map((n) => `  <sitemap><loc>${brand.url}/sitemaps/${n}.xml</loc></sitemap>`).join("\n")}\n</sitemapindex>`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
