import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProductsOverviewSection } from "@/components/products/overview/products-overview-section";
import { routing } from "@/i18n/routing";
import { createLocalizedMetadata } from "@/lib/localized-metadata";

interface ProductsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ProductsPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Products.metadata" });

  return createLocalizedMetadata({
    locale,
    pathname: "/products",
    title: t("title"),
    description: t("description"),
  });
}

export default async function ProductsPage({
  params,
}: ProductsPageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return <ProductsOverviewSection locale={locale} />;
}
