import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { localizedAlternates, localizedUrl } from "@/lib/localized-metadata";
import { catalogProductSlugs, dedicatedProductSlugs } from "@/lib/product-routes";

const STATIC_ROUTES = [
  "/",
  "/about",
  "/book-demo",
  "/products",
  "/privacy-policy",
  "/terms-of-use",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const productRoutes = [...dedicatedProductSlugs, ...catalogProductSlugs].map((slug) => `/products/${slug}`);
  const routes = [...STATIC_ROUTES, ...productRoutes];
  return routes.flatMap((route) => {
    const languages = localizedAlternates(route);
    return routing.locales.map((locale) => ({
      url: localizedUrl(route, locale),
      alternates: { languages },
    }));
  });
}
