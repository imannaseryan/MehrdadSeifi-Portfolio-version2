// sitemap.ts — full sitemap for mehrdadseif.ir.
// Includes ALL 11 live URLs (verified 2026-12-20) + every new URL from this
// pack, with hreflang alternates (en / fa / x-default) matching the live
// pattern: EN at root, FA home at /fa, FA articles at /articles/fa/<slug>,
// other FA pages under /fa/*.
import type { MetadataRoute } from "next";
import { articleIndex } from "../lib/articles";
import { products, siteInfo } from "../lib/site-data";

const BASE = siteInfo.url;
const NOW = new Date("2026-12-20");

type Entry = MetadataRoute.Sitemap[number];

function pair(
  enPath: string,
  faPath: string,
  opts: { priority?: number; changeFrequency?: Entry["changeFrequency"] } = {},
): Entry[] {
  const languages = {
    en: `${BASE}${enPath}`,
    fa: `${BASE}${faPath}`,
    "x-default": `${BASE}${enPath}`,
  };
  const common = {
    lastModified: NOW,
    changeFrequency: opts.changeFrequency ?? ("monthly" as const),
    priority: opts.priority ?? 0.7,
    alternates: { languages },
  };
  return [
    { url: `${BASE}${enPath}`, ...common },
    { url: `${BASE}${faPath}`, ...common },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: Entry[] = [];

  // ── Live URLs (11) ──────────────────────────────────────────────────────
  entries.push(...pair("/", "/fa", { priority: 1, changeFrequency: "weekly" }));
  entries.push(...pair("/articles", "/articles/fa", { priority: 0.9, changeFrequency: "weekly" }));

  for (const a of articleIndex) {
    if (a.hasFa) {
      entries.push(...pair(`/articles/${a.slug}`, `/articles/fa/${a.slug}`, { priority: 0.8 }));
    } else {
      // admin-key-web3-security: EN only on the live site. When the proposed
      // FA translation ships, switch this to pair(...) and add the FA URL.
      entries.push({
        url: `${BASE}/articles/${a.slug}`,
        lastModified: NOW,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: { en: `${BASE}/articles/${a.slug}`, "x-default": `${BASE}/articles/${a.slug}` },
        },
      });
    }
  }

  // ── New URLs from this pack ─────────────────────────────────────────────
  entries.push(...pair("/faq", "/fa/faq", { priority: 0.8 }));
  entries.push(...pair("/products", "/fa/products", { priority: 0.9, changeFrequency: "weekly" }));
  entries.push(...pair("/service-request", "/fa/service-request", { priority: 0.9 }));

  for (const p of products) {
    entries.push(...pair(`/products/${p.slug}`, `/fa/products/${p.slug}`, { priority: 0.8 }));
  }

  return entries;
}
