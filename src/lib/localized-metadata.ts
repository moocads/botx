import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { createElement } from "react";
import { routing, type Locale } from "@/i18n/routing";
import { productPrices, type ProductId } from "@/lib/product-pricing";
import { siteConfig } from "@/lib/site-config";

interface LocalizedMetadataOptions {
  locale: Locale;
  pathname: string;
  title: string;
  description: string;
}

function localizedPath(pathname: string, locale: Locale) {
  return locale === routing.defaultLocale
    ? pathname
    : `/${locale}${pathname === "/" ? "" : pathname}`;
}

export function localizedUrl(pathname: string, locale: Locale) {
  return new URL(localizedPath(pathname, locale), siteConfig.url).toString();
}

export function createLocalizedMetadata({
  locale,
  pathname,
  title,
  description,
}: LocalizedMetadataOptions): Metadata {
  const canonical = localizedPath(pathname, locale);
  const ogImage = new URL(siteConfig.ogImage, siteConfig.url).toString();

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: localizedPath(pathname, "en"),
        zh: localizedPath(pathname, "zh"),
        fr: localizedPath(pathname, "fr"),
        "x-default": localizedPath(pathname, routing.defaultLocale),
      },
    },
    openGraph: {
      title,
      description,
      url: localizedUrl(pathname, locale),
      locale: locale === "zh" ? "zh_CN" : locale === "fr" ? "fr_CA" : "en_CA",
      images: [{ url: ogImage, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

type SchemaNode = { "@type": string; "@id"?: string; [property: string]: unknown };

const schemaLanguages = { en: "en-CA", zh: "zh-Hans", fr: "fr-CA" } as const;
const homeUrl = localizedUrl("/", routing.defaultLocale);
const organizationId = `${homeUrl}#organization`;
const websiteId = `${homeUrl}#website`;

export function JsonLd({ nodes }: { nodes: readonly SchemaNode[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": nodes });
  return createElement("script", {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: json.replace(/</g, "\\u003c") },
  });
}

export const organizationSchema = {
  "@type": "Organization",
  "@id": organizationId,
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  url: homeUrl,
  logo: new URL("/botx-logo.svg", siteConfig.url).toString(),
  email: siteConfig.contact.email,
  areaServed: { "@type": "Country", name: "Canada" },
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": websiteId,
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  url: homeUrl,
  publisher: { "@id": organizationId },
  inLanguage: Object.values(schemaLanguages),
};

export function webPageSchema({
  locale,
  pathname,
  title,
  description,
  type = "WebPage",
}: LocalizedMetadataOptions & { type?: "WebPage" | "AboutPage" | "CollectionPage" }) {
  const url = localizedUrl(pathname, locale);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: schemaLanguages[locale],
    isPartOf: { "@id": websiteId },
  };
}

export function breadcrumbSchema(
  locale: Locale,
  pathname: string,
  name: string,
  parents: readonly { pathname: string; name: string }[] = [],
) {
  const trail = [{ pathname: "/", name: siteConfig.shortName }, ...parents, { pathname, name }];
  return {
    "@type": "BreadcrumbList",
    "@id": `${localizedUrl(pathname, locale)}#breadcrumb`,
    itemListElement: trail.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: localizedUrl(entry.pathname, locale),
    })),
  };
}

type ProductSchemaDetails = {
  id: ProductId;
  name: string;
  description: string;
  image: string;
};

export async function ProductJsonLd({
  locale,
  pathname,
  title,
  description,
  models,
}: LocalizedMetadataOptions & { models: readonly ProductSchemaDetails[] }) {
  const nav = await getTranslations({ locale, namespace: "Nav" });
  const isSeries = models.length > 1;
  const breadcrumb = breadcrumbSchema(locale, pathname, title, [
    { pathname: "/products", name: nav("products") },
  ]);
  const page = webPageSchema({
    locale,
    pathname,
    title,
    description,
    type: isSeries ? "CollectionPage" : "WebPage",
  });
  const products = models.map(({ id, name, description, image }) => {
    const price = productPrices[id];
    return {
      "@type": "Product",
      "@id": `${page.url}#${isSeries ? `product-${id}` : "product"}`,
      url: page.url,
      name,
      description,
      image: new URL(image, siteConfig.url).toString(),
      brand: { "@type": "Brand", name: "PUDU" },
      ...(price !== null ? {
        offers: {
          "@type": "Offer",
          url: page.url,
          price,
          priceCurrency: "CAD",
          seller: { "@type": "Organization", "@id": organizationId, name: siteConfig.name },
        },
      } : {}),
    };
  });

  return JsonLd({ nodes: [
    {
      ...page,
      breadcrumb: { "@id": breadcrumb["@id"] },
      mainEntity: products.map((product) => ({ "@id": product["@id"] })),
    },
    breadcrumb,
    ...products,
  ] });
}
