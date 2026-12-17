import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AboutCareSection } from "@/components/about/sections/about-care-section";
import { AboutCompanySection } from "@/components/about/sections/about-company-section";
import { AboutHeroSection } from "@/components/about/sections/about-hero-section";
import { AboutLocalSection } from "@/components/about/sections/about-local-section";
import { AboutProofSection } from "@/components/about/sections/about-proof-section";
import { routing } from "@/i18n/routing";
import {
  breadcrumbSchema,
  createLocalizedMetadata,
  JsonLd,
  organizationSchema,
  webPageSchema,
} from "@/lib/localized-metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "About.metadata" });

  return createLocalizedMetadata({
    locale,
    pathname: "/about",
    title: t("title"),
    description: t("description"),
  });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "About.hero" });
  const description = t("description");
  const breadcrumb = breadcrumbSchema(locale, "/about", t("label"));
  const page = webPageSchema({
    locale,
    pathname: "/about",
    title: t("label"),
    description,
    type: "AboutPage",
  });

  return (
    <>
      <JsonLd nodes={[
        {
          ...page,
          mainEntity: { "@id": organizationSchema["@id"] },
          breadcrumb: { "@id": breadcrumb["@id"] },
        },
        { ...organizationSchema, description: { "@value": description, "@language": page.inLanguage } },
        breadcrumb,
      ]} />
      <AboutHeroSection locale={locale} />
      <AboutCompanySection locale={locale} />
      <AboutProofSection locale={locale} />
      <AboutLocalSection locale={locale} />
      <AboutCareSection locale={locale} />
    </>
  );
}
