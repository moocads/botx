import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { GtProductPage } from "@/components/products/detail/gt-product-page";
import { routing } from "@/i18n/routing";
import { createLocalizedMetadata } from "@/lib/localized-metadata";

const HERO_IMAGE = "https://cdn.pudutech.com/s1_head_pc_799074e916.webp";
const MOBILE_HERO_IMAGE = "https://cdn.pudutech.com/S1_H5_a7e33cc92e.webp";
const SPECIFICATIONS_IMAGE = "https://cdn.pudutech.com/S14_b6ef147a61.png";

interface Gt7ProductPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: Gt7ProductPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return createLocalizedMetadata({
    locale,
    pathname: "/products/gt7",
    title: t("gt7Title"),
    description: t("gt7Description"),
  });
}

export default async function Gt7ProductPage({
  params,
}: Gt7ProductPageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    <GtProductPage
      heroImage={HERO_IMAGE}
      locale={locale}
      mobileHeroImage={MOBILE_HERO_IMAGE}
      namespace="Gt7"
      specificationsImage={SPECIFICATIONS_IMAGE}
    />
  );
}
