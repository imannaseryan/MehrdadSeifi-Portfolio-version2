// robots.ts — keeps the live Sitemap line and allows all crawlers.
// (The live robots.txt already exists; this generates the same policy
// from the Next source so it survives future deploys.)
import type { MetadataRoute } from "next";
import { siteInfo } from "../lib/site-data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteInfo.url}/sitemap.xml`,
    host: siteInfo.url,
  };
}
