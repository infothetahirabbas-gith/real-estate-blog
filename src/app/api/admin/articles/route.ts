import { getDb, listCmsArticles } from "@/lib/db";
import { currentAdmin } from "@/lib/auth";
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export async function GET() {
  if (!(await currentAdmin())) return Response.json({ error: "Unauthorised" }, { status: 401 });
  return Response.json({ articles: listCmsArticles() });
}
export async function POST(req: Request) {
  if (!(await currentAdmin())) return Response.json({ error: "Unauthorised" }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  if (!b.title || !b.category_slug) return Response.json({ error: "Title and category are required." }, { status: 400 });
  const now = new Date().toISOString();
  const body = JSON.stringify([{ heading: "Overview", paragraphs: String(b.body || "").split(/\n{2,}/).filter(Boolean) }]);
  const info = getDb().prepare(`INSERT INTO cms_articles
    (slug, title, category_slug, subcategory, country, excerpt, body_json, checklist_json, status, workflow, seo_title, seo_description, canonical, noindex, scheduled_at, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, '[]', ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(slug) DO UPDATE SET title=excluded.title, category_slug=excluded.category_slug, subcategory=excluded.subcategory,
    country=excluded.country, excerpt=excluded.excerpt, body_json=excluded.body_json, status=excluded.status, workflow=excluded.workflow,
    seo_title=excluded.seo_title, seo_description=excluded.seo_description, canonical=excluded.canonical, noindex=excluded.noindex,
    scheduled_at=excluded.scheduled_at, updated_at=excluded.updated_at`)
    .run(slugify(b.slug || b.title), b.title, b.category_slug, b.subcategory || "", b.country || "Global", b.excerpt || "",
      body, b.status || "draft", b.workflow || "idea", b.seo_title || "", b.seo_description || "", b.canonical || "",
      b.noindex ? 1 : 0, b.scheduled_at || "", now, now);
  return Response.json({ ok: true, id: Number(info.lastInsertRowid), slug: slugify(b.slug || b.title) });
}
export async function DELETE(req: Request) {
  if (!(await currentAdmin())) return Response.json({ error: "Unauthorised" }, { status: 401 });
  const { slug } = await req.json().catch(() => ({}));
  const info = getDb().prepare("DELETE FROM cms_articles WHERE slug = ?").run(slug || "");
  return Response.json({ ok: true, deleted: info.changes });
}
