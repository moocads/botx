import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LegalDocumentSection } from "@/components/legal/legal-document-section";
import { routing } from "@/i18n/routing";
import { createLocalizedMetadata } from "@/lib/localized-metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/terms-of-use">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "TermsOfUse.metadata" });

  return createLocalizedMetadata({
    locale,
    pathname: "/terms-of-use",
    title: t("title"),
    description: t("description"),
  });
}

export default async function TermsOfUsePage({
  params,
}: PageProps<"/[locale]/terms-of-use">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return <LegalDocumentSection locale={locale} namespace="TermsOfUse" />;
}
