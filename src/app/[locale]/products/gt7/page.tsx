import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { GtProductPage } from "@/components/products/detail/gt-product-page";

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
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return { title: t("gt7Title"), description: t("gt7Description") };
}

export default async function Gt7ProductPage({
  params,
}: Gt7ProductPageProps) {
  const { locale } = await params;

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
