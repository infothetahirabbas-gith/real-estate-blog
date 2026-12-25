-- Production PostgreSQL target schema (pending DATABASE_URL integration).
-- Mirrors the local SQLite tables in src/lib/db.ts, plus multi-user roles.
CREATE TABLE users (
  id SERIAL PRIMARY KEY, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('super_admin','admin','editor_in_chief','managing_editor','country_editor','author','contributor','reviewer','seo_manager','research_editor')),
  display_name TEXT, bio TEXT, expertise TEXT, created_at TIMESTAMPTZ DEFAULT now()
);
CREATE TABLE categories (
  slug TEXT PRIMARY KEY, name TEXT NOT NULL, intro TEXT, seo_title TEXT,
  seo_description TEXT, updated_at TIMESTAMPTZ DEFAULT now()
);
CREATE TABLE subcategories (
  id SERIAL PRIMARY KEY, category_slug TEXT REFERENCES categories(slug),
  slug TEXT NOT NULL, name TEXT NOT NULL, UNIQUE (category_slug, slug)
);
CREATE TABLE countries (slug TEXT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE places (
  id SERIAL PRIMARY KEY, country_slug TEXT REFERENCES countries(slug),
  kind TEXT CHECK (kind IN ('region','city')), slug TEXT NOT NULL, name TEXT NOT NULL,
  region TEXT, UNIQUE (country_slug, kind, slug)
);
CREATE TABLE articles (
  id SERIAL PRIMARY KEY, slug TEXT UNIQUE NOT NULL, title TEXT NOT NULL,
  category_slug TEXT REFERENCES categories(slug), subcategory TEXT,
  country TEXT DEFAULT 'Global', excerpt TEXT, body_json JSONB DEFAULT '[]',
  checklist_json JSONB DEFAULT '[]', sources_json JSONB DEFAULT '[]',
  author_id INTEGER REFERENCES users(id), reviewer_id INTEGER REFERENCES users(id),
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft','scheduled','published','archived')),
  workflow TEXT DEFAULT 'idea', seo_title TEXT, seo_description TEXT,
  canonical TEXT, noindex BOOLEAN DEFAULT FALSE, scheduled_at TIMESTAMPTZ,
  published_at TIMESTAMPTZ, created_at TIMESTAMPTZ DEFAULT now(), updated_at TIMESTAMPTZ DEFAULT now()
);
CREATE TABLE article_revisions (
  id SERIAL PRIMARY KEY, article_id INTEGER REFERENCES articles(id),
  body_json JSONB, edited_by INTEGER REFERENCES users(id), created_at TIMESTAMPTZ DEFAULT now()
);
CREATE TABLE glossary_terms (
  slug TEXT PRIMARY KEY, term TEXT NOT NULL, definition TEXT, explanation TEXT,
  example TEXT, country_context TEXT, related TEXT[]
);
CREATE TABLE subscribers (
  id SERIAL PRIMARY KEY, email TEXT UNIQUE NOT NULL, country TEXT, topics TEXT,
  consent_at TIMESTAMPTZ NOT NULL, token TEXT NOT NULL, status TEXT DEFAULT 'active'
);
CREATE TABLE contact_messages (
  id SERIAL PRIMARY KEY, name TEXT, email TEXT, subject TEXT, message TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);
CREATE TABLE redirects (
  id SERIAL PRIMARY KEY, from_path TEXT UNIQUE NOT NULL, to_path TEXT NOT NULL,
  status_code INTEGER DEFAULT 301
);
CREATE INDEX idx_articles_category ON articles(category_slug, status);
CREATE INDEX idx_articles_country ON articles(country, status);
