import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { catalogProductSlugs } from "@/lib/product-routes";
import { siteConfig } from "@/lib/site-config";

const STATIC_ROUTES = [
  "/",
  "/about",
  "/book-demo",
  "/products",
  "/products/gt7",
  "/products/gt5",
  "/products/gt3",
  "/products/et1",
  "/privacy-policy",
  "/terms-of-use",
];

function localizedUrl(route: string, locale: string) {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  const path = route === "/" ? prefix || "/" : `${prefix}${route}`;
  return new URL(path, siteConfig.url).toString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...STATIC_ROUTES, ...catalogProductSlugs.map((slug) => `/products/${slug}`)];
  return routes.map((route) => ({
    url: localizedUrl(route, routing.defaultLocale),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
    alternates: {
      languages: Object.fromEntries(
        [
          ...routing.locales.map((locale) => [locale, localizedUrl(route, locale)]),
          ["x-default", localizedUrl(route, routing.defaultLocale)],
        ],
      ),
    },
  }));
}
