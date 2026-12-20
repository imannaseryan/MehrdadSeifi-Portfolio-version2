# LAYOUT-PATCH — merge guide for mehrdadseif.ir

**Read this first.** The live site (verified 2026-12-20) is **ahead of the fork repo**: it already has rich title/description, OG + Twitter cards, canonical, Person + Organization + WebSite JSON-LD, robots.txt + sitemap.xml (11 URLs with hreflang), `/fa` Persian home, `/articles` + `/articles/fa`, and 4 live articles. **Do not replace live metadata or JSON-LD.** This patch is additive: merge the pieces below into the **live source** (the repo that produces the current static export), not blindly into the old fork.

Live URL pattern (keep it): EN at root, FA home at `/fa`, FA articles at `/articles/fa/<slug>`. New FA pages from this pack follow `/fa/faq`, `/fa/products/[slug]`, `/fa/service-request`.

---

## 1. What the live site already has (do not touch)

- Title/description, OG + Twitter, canonical (apex; `www` serves same content with apex canonical).
- Person + Organization + WebSite JSON-LD.
- robots.txt, sitemap.xml (11 URLs, hreflang en/fa/x-default).
- `/articles` + `/articles/fa` indexes; articles: `banks-becoming-wallets` (EN+FA), `x402-agent-economy` (EN+FA), `medusa-nextjs-ecommerce` (EN+FA, Article + Breadcrumb JSON-LD), `admin-key-web3-security` (EN only).
- Cloudflare hosting (proxied), GSC verified, Email Routing MX.

## 2. Files to copy in (from this pack)

Copy `next-additions/` over the live source tree, mirroring paths:

```
lib/site-data.ts            lib/articles.ts
components/JsonLd.tsx       components/PageShell.tsx
components/FaqBlock.tsx     components/ArticleView.tsx
components/ProductView.tsx  components/ServiceRequestForm.tsx
app/globals-additions.css
app/articles/page.tsx            app/articles/fa/page.tsx
app/articles/[slug]/page.tsx     app/articles/fa/[slug]/page.tsx
app/faq/page.tsx                 app/fa/faq/page.tsx
app/products/page.tsx            app/fa/products/page.tsx
app/products/[slug]/page.tsx     app/fa/products/[slug]/page.tsx
app/service-request/page.tsx     app/fa/service-request/page.tsx
app/service-request/service-request.css
app/sitemap.ts                   app/robots.ts
public/llms.txt
```

**Merge caution — articles:** `app/articles/[slug]` and `app/articles/fa/[slug]` in this pack emit **only the 3 new slugs** (`building-dex-bsc`, `response-smart-support`, `railsync-raja-booking`) via `generateStaticParams` + `dynamicParams = false`. If the live source renders its 4 existing articles through a `[slug]` route, merge the new articles into that route's data instead of overwriting the file — the goal is: existing 4 articles keep their pages/URLs/JSON-LD; the 3 new ones are added. Same for the articles index: this pack's index lists all 7 (new + existing); merge its data source (`lib/articles.ts` → `articleIndex`) into the live index.

**Static export:** the live build is a static export. All new dynamic routes include `generateStaticParams`; `sitemap.ts`/`robots.ts` are build-time metadata routes and work with `output: "export"`. The service-request form is client-side and posts to an external API (see §7) — no server actions needed.

**Image TODO:** `lib/site-data.ts` references `/images/response.png` for the response product OG image — add that file to `public/images/` (any response cover; 1200×630 recommended).

## 3. Layout additions (`app/layout.tsx`)

### 3a. Import the additive CSS (after globals)

```tsx
import "./globals.css";
import "./globals-additions.css";
```

### 3b. Add ProfessionalService JSON-LD (keep existing Person/Organization/WebSite)

Add this alongside the existing JSON-LD blocks in the root layout (server-rendered, e.g. a `<script type="application/ld+json">` in `<body>` or your existing JSON-LD helper):

```tsx
const professionalServiceLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Mehrdad Seifi — Blockchain & Full-Stack Engineering",
  url: "https://mehrdadseif.ir",
  email: "info@mehrdadseif.ir",
  founder: { "@type": "Person", name: "Mehrdad Seifi", url: "https://mehrdadseif.ir" },
  sameAs: [
    "https://github.com/mehrdadseifi2004-blockchain",
    "https://t.me/Mehrdadseifii",
    "https://www.linkedin.com/in/mehrdad-seifi-23a7b329/",
  ],
  areaServed: "Worldwide",
  knowsLanguage: ["fa", "en"],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Development" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "UI/UX Design" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Digital Products & E-Commerce" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Blockchain & Web3 Development" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI & Automation" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Technical Consulting" } },
  ],
};
```

FAQPage JSON-LD is **per-page** in this pack (FAQ page, product pages, article pages via `components/FaqBlock.tsx`) — do not add a site-wide FAQPage block to the layout. If you want a homepage FAQ teaser later, reuse `FaqBlock` with a subset of `siteFaqs` from `lib/site-data.ts`.

### 3c. Metadata: only fill gaps

Live metadata is already rich. The one thing to verify in the live layout: `metadataBase: new URL("https://mehrdadseif.ir")` so the new pages' relative canonicals/OG resolve correctly. New pages export their own `metadata`/`generateMetadata` with canonical + hreflang alternates — no layout change needed for them.

## 4. Nav / footer link additions

Live nav already has مقالات (Articles). Add three links — محصولات (Products), سوالات متداول (FAQ), دریافت خدمت (Service Request) — to the header nav and footer nav of the live home page(s). In the fork's `app/page.tsx` shape, that means extending the nav array and `footer-nav`:

```tsx
// header nav array — add after "Services":
{ en: "Products", fa: "محصولات", href: "/products" },        // FA: "/fa/products"
{ en: "FAQ", fa: "سوالات متداول", href: "/faq" },             // FA: "/fa/faq"
{ en: "Service Request", fa: "دریافت خدمت", href: "/service-request" }, // FA: "/fa/service-request"
```

```tsx
// footer-nav — add:
<a href="/products">{t ? "محصولات" : "Products"}</a>
<a href="/faq">{t ? "سوالات متداول" : "FAQ"}</a>
<a href="/service-request">{t ? "دریافت خدمت" : "دریافت خدمت"}</a>
```

In the live source (which serves `/` EN and `/fa` FA as separate pages), use the FA hrefs on the FA page (`/fa/products`, `/fa/faq`, `/fa/service-request`) and EN hrefs on the EN page. The new pages' own header/footer already include these links via `components/PageShell.tsx`.

Also add a visible «دریافت خدمت» CTA button in the home hero actions next to the existing buttons (primary button → `/fa/service-request` on FA home, `/service-request` on EN home) — the service-request page must be discoverable from home, not only via nav.

## 5. Retrofit the 4 live articles (FAQ + CTA + internal links)

`lib/articles.ts` → `existingArticleExtensions` contains, per live article: a 5-question FAQ block (EN+FA), a CTA block, internal-link placements, and merge notes. For each article:

1. Append the FAQ block after the last body section (render with the same markup as `components/FaqBlock.tsx`, or paste the Q&As into the live article template).
2. Add FAQPage JSON-LD next to the existing Article + Breadcrumb JSON-LD (shape: see `faqPageJsonLd` in `components/FaqBlock.tsx`).
3. Add the CTA block (link target given per article; FA pages use the `/fa/...` variant).
4. Weave in the internal links at the noted spots.
5. **Skim-verify each FAQ answer against the live article body** — answers were written from each article's topic; align wording where the article is more specific. Two answers carry TODO_MEHRDAD notes (x402 payment assets; admin-key recommendations).

Special case — `admin-key-web3-security` (EN only): apply the EN FAQ now. The FA FAQs in the extension are a **proposed translation draft**; ship them together with a proposed FA translation of the article at `/articles/fa/admin-key-web3-security`, then flip its sitemap entry to a full en/fa pair (marked in `app/sitemap.ts`).

Medusa article note: the live `medusa-nextjs-ecommerce` article (~1900 words) is **not** duplicated by this pack. Its extension adds the missing FAQ block + FAQPage JSON-LD + CTA to `/service-request?service=product:jahane-emrooz` + links to `/products/jahane-emrooz` and the new response article.

## 6. response widget embed

Add the response widget to the root layout so it appears site-wide. The widget URL comes from an env var so it can be pointed at Mehrdad's own response deployment after Plan B/C installation:

```tsx
// app/layout.tsx — inside <body>, after {children}
{process.env.NEXT_PUBLIC_RESPONSE_WIDGET_URL ? (
  <script src={process.env.NEXT_PUBLIC_RESPONSE_WIDGET_URL} defer />
) : null}
```

- Set `NEXT_PUBLIC_RESPONSE_WIDGET_URL` to the widget script URL of the deployed response instance. Until Mehrdad's own instance is live, the demo deployment is `https://response.krntcoin.workers.dev` — use its widget URL only if you want the demo KB answering on the portfolio; otherwise leave the env unset (no widget) until installation.
- If the widget script needs a site/tenant id attribute, add it per the response widget docs at install time (placeholder intentionally minimal).

## 7. Environment variables

```bash
# .env.local / Cloudflare Pages env (build-time, NEXT_PUBLIC_*)
NEXT_PUBLIC_SERVICE_API_URL=https://<service-request-api-host>
NEXT_PUBLIC_RESPONSE_WIDGET_URL=https://<response-host>/<widget-script>
```

- `NEXT_PUBLIC_SERVICE_API_URL`: base URL of the service-request backend (separate pack). The form POSTs JSON to `${NEXT_PUBLIC_SERVICE_API_URL}/api/service-requests` with fields `{ name, contactType, contact, serviceType, description, budget, timeline, lang, website (honeypot), source }` and expects `{ trackingCode }` in the response (also accepts `tracking_code`/`id`). If unset, the form posts to a relative `/api/service-requests` — set it before launch.
- `NEXT_PUBLIC_RESPONSE_WIDGET_URL`: see §6.

## 8. IndexNow

`public/REPLACE-WITH-INDEXNOW-KEY.txt` is a placeholder with full instructions inside. Summary: generate a key, rename the file to `<key>.txt`, put the key as its only content, deploy, verify `https://mehrdadseif.ir/<key>.txt`, then submit new/changed URLs:

```bash
curl -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json" \
  -d '{
    "host": "mehrdadseif.ir",
    "key": "<your-key>",
    "keyLocation": "https://mehrdadseif.ir/<your-key>.txt",
    "urlList": ["https://mehrdadseif.ir/articles/building-dex-bsc", "..."]
  }'
```

Submit only new/changed URLs per deploy. Delete the placeholder file if IndexNow is not being activated yet.

## 9. URL map (new pages)

| EN | FA | Source |
|---|---|---|
| `/articles/building-dex-bsc` | `/articles/fa/building-dex-bsc` | `app/articles/[slug]`, `app/articles/fa/[slug]` |
| `/articles/response-smart-support` | `/articles/fa/response-smart-support` | same |
| `/articles/railsync-raja-booking` | `/articles/fa/railsync-raja-booking` | same |
| `/faq` | `/fa/faq` | `app/faq`, `app/fa/faq` |
| `/products`, `/products/[slug]` | `/fa/products`, `/fa/products/[slug]` | `app/products`, `app/fa/products` |
| `/service-request` | `/fa/service-request` | `app/service-request`, `app/fa/service-request` |

Product slugs: `jahane-emrooz`, `sarraff`, `krnt`, `krnt-token`, `krnt-smart-contract`, `electroniro`, `akahareb`, `akatizz`, `amin-auto`, `omid-damghani`, `railsync`, `response`.

## 10. Pre-launch checklist

- [ ] Answer every `TODO_MEHRDAD` in `lib/site-data.ts` + `lib/articles.ts` (see `pack/content/CONTENT-FA.md` for the question list) and update the affected copy.
- [ ] Add `public/images/response.png`.
- [ ] Set `NEXT_PUBLIC_SERVICE_API_URL`; submit a test request end-to-end and confirm the tracking code shows.
- [ ] Verify the 4 live articles still render unchanged after the articles-route merge; check their new FAQ blocks + JSON-LD (Rich Results Test).
- [ ] Check `/sitemap.xml` contains the 11 live URLs + new ones; resubmit in GSC (owner clicks only — never auto-request indexing).
- [ ] Confirm hreflang pairs on new pages (EN ↔ FA) and that `www` still canonicals to apex.
- [ ] Mobile check (390px) on `/fa/service-request`, one FA article, one FA product page: form usable, RTL correct, YekanBakh rendering.
- [ ] Decide on the response widget env (§6) and the IndexNow key (§8).
