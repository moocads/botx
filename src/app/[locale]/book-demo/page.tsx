import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BookDemoHeroSection } from "@/components/book-demo/sections/book-demo-hero-section";
import { BookDemoSection } from "@/components/book-demo/sections/book-demo-section";
import { routing } from "@/i18n/routing";
import { breadcrumbSchema, createLocalizedMetadata, JsonLd, webPageSchema } from "@/lib/localized-metadata";

interface BookDemoPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: BookDemoPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "BookDemo.metadata" });

  return createLocalizedMetadata({
    locale,
    pathname: "/book-demo",
    title: t("title"),
    description: t("description"),
  });
}

export default async function BookDemoPage({ params }: BookDemoPageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "BookDemo" });
  const title = t("eyebrow");
  const breadcrumb = breadcrumbSchema(locale, "/book-demo", title);
  const page = webPageSchema({
    locale,
    pathname: "/book-demo",
    title,
    description: t("bannerDescription"),
    type: "ContactPage",
  });

  return (
    <>
      <JsonLd nodes={[{ ...page, breadcrumb: { "@id": breadcrumb["@id"] } }, breadcrumb]} />
      <BookDemoHeroSection locale={locale} />
      <BookDemoSection locale={locale} />
    </>
  );
}
