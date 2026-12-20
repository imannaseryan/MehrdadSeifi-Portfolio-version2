# Cloudflare Pages settings — Mehrdad portfolio (Next.js 14)

- Framework preset: Next.js (Static HTML Export) OR use `@cloudflare/next-on-pages` if SSR needed.
  This site is a client-rendered single page + new static-friendly pages (articles/FAQ/products use generateStaticParams), so static export is recommended:
  - Build command: `npm run build` with `output: 'export'` enabled via env `NEXT_OUTPUT=export` (see next.config snippet in repo overlay `next.config.mjs` — if absent, add `output: 'export'` + `images: { unoptimized: true }`).
  - Build output directory: `out`
- Node version: 20 (set env `NODE_VERSION=20`).
- Environment variables (Production):
  - `NEXT_PUBLIC_SERVICE_API_URL` — service-request Worker URL (printed by backend/deploy.sh)
  - `NEXT_PUBLIC_RESPONSE_WIDGET_URL` — response Worker URL + `/widget.js`
  - `NEXT_PUBLIC_SITE_URL` — https://mehrdadseif.ir
- Custom domain: mehrdadseif.ir (+ www redirect to apex).
- After first deploy: submit sitemap https://mehrdadseif.ir/sitemap.xml in Google Search Console + Bing Webmaster; IndexNow key file is in public/ (submit URLs with the key once live).
