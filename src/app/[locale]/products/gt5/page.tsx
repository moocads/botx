import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { GtProductPage } from "@/components/products/detail/gt-product-page";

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
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return { title: t("gt5Title"), description: t("gt5Description") };
}

export default async function Gt5ProductPage({
  params,
}: Gt5ProductPageProps) {
  const { locale } = await params;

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
