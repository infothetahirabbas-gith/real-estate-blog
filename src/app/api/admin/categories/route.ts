import { getDb } from "@/lib/db";
import { currentAdmin } from "@/lib/auth";
export async function POST(req: Request) {
  if (!(await currentAdmin())) return Response.json({ error: "Unauthorised" }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  if (!b.slug || !b.name) return Response.json({ error: "Slug and name are required." }, { status: 400 });
  getDb().prepare(`INSERT INTO cms_categories (slug, name, intro, seo_title, seo_description, updated_at) VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT(slug) DO UPDATE SET name=excluded.name, intro=excluded.intro, seo_title=excluded.seo_title, seo_description=excluded.seo_description, updated_at=excluded.updated_at`)
    .run(b.slug, b.name, b.intro || "", b.seo_title || "", b.seo_description || "", new Date().toISOString());
  return Response.json({ ok: true });
}
