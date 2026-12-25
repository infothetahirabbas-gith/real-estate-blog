# Global Real Estate Media Platform (working title: Property Atlas)

Premium real estate publication for the USA, UK, Canada and Australia.
Brand name is pending from the publisher: rename in `src/config/brand.ts` (one edit).
GitHub target: `infothetahirabbas-gith/real-estate-blog`. Vercel project: `real-estate-blog`.
This codebase is push-ready; repo and hosting creation are handled separately.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # production server
npm test           # calculator formula tests
BASE=http://localhost:3000 npm run qa   # link/title/em-dash crawler (server must be running)
```

## CMS
- Admin: `/admin/` (login at `/admin/login/`).
- Local development login (only when env vars are unset and NODE_ENV is not production):
  `admin@example.com` / `change-me`.
- Production: set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SESSION_SECRET` (see `.env.example`).
  Production login is disabled until they are set.
- Data persists in SQLite at `data/app.db` via the Node.js built-in driver.
  Production target is PostgreSQL: schema in `docs/postgres-schema.sql`,
  `DATABASE_URL` is a pending integration.

## Pending integrations (not connected, never faked)
- Final brand name and domain
- Production PostgreSQL (`DATABASE_URL`)
- GA4 / Search Console / Tag Manager IDs
- Newsletter sending provider (signups already persist with consent + unsubscribe token)
- Advertising and affiliate accounts
- Verified dated tax bands for official stamp duty / land transfer calculators

## Rules baked in
- No em dash anywhere in content, titles or metadata.
- No fabricated statistics, rates, authors, credentials or rankings.
- Country legal/tax content is jurisdiction-labelled, never mixed.
- Thin subcategory hubs are noindex until a matching guide publishes.

## Deploy (replaces the animated foundation page)
- GitHub: https://github.com/infothetahirabbas-gith/real-estate-blog (public, main).
  Connector push is blocked until the repo is selected for the GitHub App (403);
  after selection, push this codebase to main.
- Vercel project: `real-estate-blog`, live at https://real-estate-blog-global.vercel.app
  (real-estate-blog.vercel.app belongs to someone else, never use it).
  Git auto-deploy linking needs a GitHub login connection inside Vercel (owner step).
  Until then deploy with the Vercel CLI from this directory: `vercel --prod`
  after `vercel link` to the real-estate-blog project, or upload via the dashboard.
- Set production env vars in Vercel before first deploy: ADMIN_EMAIL,
  ADMIN_PASSWORD, SESSION_SECRET, NEXT_PUBLIC_SITE_URL=https://real-estate-blog-global.vercel.app
- Note: SQLite file storage does not persist on Vercel serverless. Public pages
  work, but CMS/newsletter writes need production PostgreSQL (DATABASE_URL,
  schema in docs/postgres-schema.sql) before the admin is used in production.
