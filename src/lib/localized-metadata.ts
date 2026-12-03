import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { siteConfig } from "@/lib/site-config";

interface LocalizedMetadataOptions {
  locale: Locale;
  pathname: string;
  title: string;
  description: string;
}

function localizedPath(pathname: string, locale: Locale) {
  return locale === routing.defaultLocale ? pathname : `/${locale}${pathname}`;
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
      url: new URL(canonical, siteConfig.url).toString(),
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
