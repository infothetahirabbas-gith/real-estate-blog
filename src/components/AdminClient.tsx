"use client";
import { useEffect, useState } from "react";
import { categories } from "@/data/taxonomy";
interface Row { slug: string; title: string; category_slug: string; status: string; workflow: string; updated_at: string }
const input = "mt-1 w-full rounded-lg border border-[#e5ddcb] bg-white px-3 py-2.5";
export default function AdminClient() {
  const [rows, setRows] = useState<Row[]>([]);
  const [msg, setMsg] = useState("");
  const [seo, setSeo] = useState<string[]>([]);
  async function load() {
    const res = await fetch("/api/admin/articles/");
    if (res.ok) { const d = await res.json(); setRows(d.articles); }
  }
  useEffect(() => { load(); }, []);
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    const warnings: string[] = [];
    if (!payload.seo_title) warnings.push("Missing SEO title: page title will be used.");
    if (!payload.seo_description) warnings.push("Missing meta description.");
    if (!payload.excerpt) warnings.push("Missing excerpt.");
    setSeo(warnings);
    const res = await fetch("/api/admin/articles/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const d = await res.json().catch(() => ({}));
    setMsg(res.ok ? `Saved "${payload.title}" as ${payload.status} (slug: ${d.slug}). Persisted in the database.` : (d.error || "Save failed."));
    if (res.ok) { load(); }
  }
  async function saveCategory(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/admin/categories/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(fd.entries())) });
    setMsg(res.ok ? "Category saved to the database. Public category page now uses this name and intro." : "Category save failed.");
  }
  async function del(slug: string) {
    await fetch("/api/admin/articles/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug }) });
    setMsg(`Deleted ${slug}.`); load();
  }
  return (
    <div className="grid lg:grid-cols-2 gap-10 items-start">
      <section className="rounded-3xl border border-[#e5ddcb] bg-white p-6">
        <h2 className="font-display text-2xl font-bold">Create or edit article</h2>
        <form onSubmit={save} className="grid gap-4 mt-5">
          <label className="text-sm font-semibold">Title<input name="title" required className={input} /></label>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="text-sm font-semibold">Slug (blank = from title)<input name="slug" className={input} /></label>
            <label className="text-sm font-semibold">Category
              <select name="category_slug" className={input}>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select>
            </label>
            <label className="text-sm font-semibold">Subcategory<input name="subcategory" className={input} /></label>
            <label className="text-sm font-semibold">Country / jurisdiction
              <select name="country" className={input}><option>Global</option><option>United States</option><option>United Kingdom</option><option>Canada</option><option>Australia</option></select>
            </label>
            <label className="text-sm font-semibold">Status
              <select name="status" className={input}><option value="draft">Draft</option><option value="published">Published</option><option value="scheduled">Scheduled</option></select>
            </label>
            <label className="text-sm font-semibold">Workflow stage
              <select name="workflow" className={input}>
                {["idea", "brief", "writing", "editing", "fact-checking", "seo-review", "approval", "publishing"].map((w) => <option key={w} value={w}>{w}</option>)}
              </select>
            </label>
          </div>
          <label className="text-sm font-semibold">Schedule date (for scheduled status)<input name="scheduled_at" type="datetime-local" className={input} /></label>
          <label className="text-sm font-semibold">Excerpt<textarea name="excerpt" rows={2} className={input} /></label>
          <label className="text-sm font-semibold">Body (blank line between paragraphs)<textarea name="body" rows={8} className={input} /></label>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="text-sm font-semibold">SEO title<input name="seo_title" className={input} /></label>
            <label className="text-sm font-semibold">Canonical URL<input name="canonical" className={input} /></label>
          </div>
          <label className="text-sm font-semibold">Meta description<textarea name="seo_description" rows={2} className={input} /></label>
          <label className="flex gap-2 text-sm"><input type="checkbox" name="noindex" value="1" /> Noindex this article</label>
          <button className="justify-self-start bg-[#b98a2f] hover:bg-[#9a7424] text-white font-semibold px-6 py-3 rounded-xl">Save to database</button>
        </form>
        {seo.length > 0 && (
          <div className="mt-5 rounded-xl bg-[#f7f2e9] border border-[#e5ddcb] p-4">
            <p className="font-bold text-sm">SEO checklist warnings</p>
            <ul className="text-sm mt-1 space-y-1">{seo.map((s) => <li key={s}>◆ {s}</li>)}</ul>
          </div>
        )}
      </section>
      <div className="space-y-8">
        <section className="rounded-3xl border border-[#e5ddcb] bg-white p-6">
          <h2 className="font-display text-2xl font-bold">CMS articles in database ({rows.length})</h2>
          {rows.length === 0 ? <p className="text-sm text-[#5b6b7a] mt-3">No CMS articles yet. Seed guides live in code; anything saved here persists in SQLite and publishes to /guides/ when status is Published.</p> : (
            <ul className="mt-4 space-y-3">
              {rows.map((r) => (
                <li key={r.slug} className="flex flex-wrap items-center gap-3 border-b border-[#e5ddcb] pb-3 text-sm">
                  <span className="font-semibold flex-1 min-w-40">{r.title}</span>
                  <span className="text-[#5b6b7a]">{r.category_slug} · {r.status} · {r.workflow}</span>
                  <a href={`/guides/${r.slug}/`} className="text-[#0f766e] font-semibold hover:underline">View</a>
                  <button onClick={() => del(r.slug)} className="text-red-700 font-semibold hover:underline">Delete</button>
                </li>
              ))}
            </ul>
          )}
          {msg && <p role="status" className="text-sm font-medium mt-4">{msg}</p>}
        </section>
        <section className="rounded-3xl border border-[#e5ddcb] bg-white p-6">
          <h2 className="font-display text-2xl font-bold">Edit category</h2>
          <form onSubmit={saveCategory} className="grid gap-4 mt-5">
            <label className="text-sm font-semibold">Category
              <select name="slug" className={input}>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select>
            </label>
            <label className="text-sm font-semibold">Display name<input name="name" required className={input} /></label>
            <label className="text-sm font-semibold">Intro<textarea name="intro" rows={4} className={input} /></label>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="text-sm font-semibold">SEO title<input name="seo_title" className={input} /></label>
              <label className="text-sm font-semibold">Meta description<input name="seo_description" className={input} /></label>
            </div>
            <button className="justify-self-start bg-[#0d1b2a] text-white font-semibold px-6 py-3 rounded-xl">Save category</button>
          </form>
        </section>
        <section className="rounded-3xl border border-[#e5ddcb] bg-[#f7f2e9] p-6 text-sm leading-relaxed">
          <h2 className="font-display text-xl font-bold">Roles and workflow</h2>
          <p className="mt-2">This milestone ships a single env-credential admin with the full editorial workflow stages (idea to publishing). Multi-user roles (Super Admin, Editor-in-Chief, Country Editor, Author, Reviewer, SEO Manager) are in the schema plan and arrive with production PostgreSQL and per-user accounts.</p>
        </section>
      </div>
    </div>
  );
}
