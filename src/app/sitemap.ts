import type { MetadataRoute } from "next";
import { loadSitemapLinks, xmlSitemap } from "@/lib/sitemap";
import { isPriceCheckSite, SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (isPriceCheckSite()) {
    return [{ url: new URL("/", SITE_URL).href }];
  }
  return xmlSitemap(await loadSitemapLinks());
}
