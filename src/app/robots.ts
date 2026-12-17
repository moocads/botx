import type { MetadataRoute } from "next";
import { preventIndexing, siteConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: preventIndexing ? undefined : new URL("/sitemap.xml", siteConfig.url).toString(),
  };
}
