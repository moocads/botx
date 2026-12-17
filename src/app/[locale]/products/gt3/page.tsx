import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { GtProductPage } from "@/components/products/detail/gt-product-page";
import { routing } from "@/i18n/routing";
import { createLocalizedMetadata } from "@/lib/localized-metadata";

const HERO_IMAGE = "https://cdn.pudutech.com/s1_head_pc_4ff68ee999.webp";
const MOBILE_HERO_IMAGE = "https://cdn.pudutech.com/S1_4ee05db53f.webp";
const SPECIFICATIONS_IMAGE = "https://cdn.pudutech.com/S9_2502e32a2a.webp";

interface Gt3ProductPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: Gt3ProductPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return createLocalizedMetadata({
    locale,
    pathname: "/products/gt3",
    title: t("gt3Title"),
    description: t("gt3Description"),
  });
}

export default async function Gt3ProductPage({
  params,
}: Gt3ProductPageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    <GtProductPage
      heroImage={HERO_IMAGE}
      locale={locale}
      mobileHeroImage={MOBILE_HERO_IMAGE}
      namespace="Gt3"
      specificationsImage={SPECIFICATIONS_IMAGE}
    />
  );
}
