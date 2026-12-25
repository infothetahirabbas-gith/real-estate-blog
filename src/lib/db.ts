import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

// Genuine persistent database for this milestone: SQLite on disk via the
// Node.js built-in driver. Production target is PostgreSQL; the schema in
// docs/postgres-schema.sql mirrors these tables and DATABASE_URL is a pending
// integration (see README). No admin state lives in the browser.
let db: InstanceType<typeof DatabaseSync> | null = null;
export function getDb() {
  if (db) return db;
  const file = process.env.DATABASE_PATH || path.join(process.cwd(), "data", "app.db");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  db = new DatabaseSync(file);
  db.exec(`
    CREATE TABLE IF NOT EXISTS cms_articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL, title TEXT NOT NULL,
      category_slug TEXT NOT NULL, subcategory TEXT DEFAULT '',
      country TEXT DEFAULT 'Global', excerpt TEXT DEFAULT '',
      body_json TEXT DEFAULT '[]', checklist_json TEXT DEFAULT '[]',
      status TEXT DEFAULT 'draft', workflow TEXT DEFAULT 'idea',
      seo_title TEXT DEFAULT '', seo_description TEXT DEFAULT '',
      canonical TEXT DEFAULT '', noindex INTEGER DEFAULT 0,
      scheduled_at TEXT DEFAULT '', created_at TEXT NOT NULL, updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS cms_categories (
      slug TEXT PRIMARY KEY, name TEXT NOT NULL, intro TEXT DEFAULT '',
      seo_title TEXT DEFAULT '', seo_description TEXT DEFAULT '', updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT UNIQUE NOT NULL,
      country TEXT DEFAULT '', topics TEXT DEFAULT '', consent_at TEXT NOT NULL,
      token TEXT NOT NULL, status TEXT DEFAULT 'active'
    );
    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL,
      subject TEXT DEFAULT '', message TEXT NOT NULL, created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS redirects (
      id INTEGER PRIMARY KEY AUTOINCREMENT, from_path TEXT UNIQUE NOT NULL,
      to_path TEXT NOT NULL, status_code INTEGER DEFAULT 301
    );
  `);
  return db;
}
export interface CmsArticle {
  id: number; slug: string; title: string; category_slug: string; subcategory: string;
  country: string; excerpt: string; body_json: string; checklist_json: string;
  status: string; workflow: string; seo_title: string; seo_description: string;
  canonical: string; noindex: number; scheduled_at: string;
  created_at: string; updated_at: string;
}
export const listCmsArticles = (): CmsArticle[] =>
  getDb().prepare("SELECT * FROM cms_articles ORDER BY updated_at DESC").all() as unknown as CmsArticle[];
export const publishedCmsArticles = (): CmsArticle[] => {
  const now = new Date().toISOString();
  return (getDb().prepare("SELECT * FROM cms_articles WHERE status='published' OR (status='scheduled' AND scheduled_at <= ?) ORDER BY updated_at DESC").all(now) as unknown as CmsArticle[]);
};
export const categoryOverride = (slug: string) =>
  getDb().prepare("SELECT * FROM cms_categories WHERE slug = ?").get(slug) as
    | { slug: string; name: string; intro: string; seo_title: string; seo_description: string }
    | undefined;
