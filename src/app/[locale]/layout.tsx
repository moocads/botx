import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageLoadingSkeleton } from "@/components/layout/page-loading-skeleton";
import { IntroAnimation } from "@/components/motion/intro-animation";
import { PageFade } from "@/components/motion/page-fade";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { routing } from "@/i18n/routing";
import { fontVariables } from "@/lib/fonts";
import { INTRO_CRITICAL_CSS } from "@/lib/intro-critical-css";
import { siteConfig } from "@/lib/site-config";
import "../globals.css";

const CLIENT_MESSAGE_NAMESPACES = ["BookDemo", "Common", "Nav"] as const;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const ogImage = new URL(siteConfig.ogImage, siteConfig.url).toString();

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t("title"), template: `%s | ${siteConfig.name}` },
    description: t("description"),
    alternates: {
      canonical: locale === routing.defaultLocale ? "/" : `/${locale}`,
      languages: { en: "/", zh: "/zh", fr: "/fr", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: t("title"),
      description: t("description"),
      url: siteConfig.url,
      locale: locale === "zh" ? "zh_CN" : locale === "fr" ? "fr_CA" : "en_CA",
      images: [{ url: ogImage, alt: t("title") }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [ogImage],
    },
    icons: { icon: "/favicon.ico" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "Common" });
  const messages = await getMessages({ locale });
  const clientMessages = Object.fromEntries(
    CLIENT_MESSAGE_NAMESPACES.map((namespace) => [namespace, messages[namespace]]),
  );

  return (
    <html
      lang={locale}
      className={fontVariables}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <style>{INTRO_CRITICAL_CSS}</style>
      </head>
      <body className="flex min-h-dvh flex-col overflow-x-hidden">
        <IntroAnimation label={t("loading")} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2"
        >
          {t("skipToContent")}
        </a>
        <Suspense fallback={<PageLoadingSkeleton label={t("loading")} />}>
          <ThemeProvider>
            <NextIntlClientProvider locale={locale} messages={clientMessages}>
              <SiteHeader locale={locale} />
              <PageFade>
                <main id="main" className="flex-1">
                  {children}
                </main>
              </PageFade>
              <SiteFooter locale={locale} />
            </NextIntlClientProvider>
          </ThemeProvider>
        </Suspense>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
