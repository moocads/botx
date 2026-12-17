import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { GtProductPage } from "@/components/products/detail/gt-product-page";
import { routing } from "@/i18n/routing";
import { createLocalizedMetadata } from "@/lib/localized-metadata";

const HERO_IMAGE = "https://cdn.pudutech.com/s1_head_pc_621c5f87c8.webp";
const MOBILE_HERO_IMAGE = "https://cdn.pudutech.com/S1_h5_51ad7d3665.webp";
const SPECIFICATIONS_IMAGE = "https://cdn.pudutech.com/S13_33310d1107.png";

interface Gt5ProductPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: Gt5ProductPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return createLocalizedMetadata({
    locale,
    pathname: "/products/gt5",
    title: t("gt5Title"),
    description: t("gt5Description"),
  });
}

export default async function Gt5ProductPage({
  params,
}: Gt5ProductPageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    <GtProductPage
      heroImage={HERO_IMAGE}
      locale={locale}
      mobileHeroImage={MOBILE_HERO_IMAGE}
      namespace="Gt5"
      specificationsImage={SPECIFICATIONS_IMAGE}
    />
  );
}
