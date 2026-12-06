import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProductCtaSection } from "@/components/products/detail/product-cta-section";
import { ProductFeatureSection } from "@/components/products/detail/product-feature-section";
import { ProductHeroSection } from "@/components/products/detail/product-hero-section";
import { ProductHighlightsSection } from "@/components/products/detail/product-highlights-section";
import { ProductSpecificationsSection } from "@/components/products/detail/product-specifications-section";
import type {
  ProductFeature,
  ProductHighlight,
  ProductSpecification,
} from "@/components/products/detail/product-types";
import { formatProductPrice } from "@/lib/product-pricing";

const HERO_IMAGE = "https://cdn.pudutech.com/s1_head_pc_68fc3db77e.webp";
const SPECIFICATIONS_IMAGE = "https://cdn.pudutech.com/s17_parameters_robot_5f3e64d7b5.png";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/products/et1">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return { title: t("et1Title"), description: t("et1Description") };
}

export default async function Et1ProductPage({
  params,
}: PageProps<"/[locale]/products/et1">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, common, products] = await Promise.all([
    getTranslations({ locale, namespace: "Et1" }),
    getTranslations({ locale, namespace: "Common" }),
    getTranslations({ locale, namespace: "Products" }),
  ]);
  const features = t.raw("features") as ProductFeature[];
  const highlights = t.raw("highlights") as ProductHighlight[];
  const specifications = t.raw("specifications.rows") as ProductSpecification[];

  return (
    <>
      <ProductHeroSection
        bookDemoLabel={common("bookDemo")}
        closeVideoLabel={common("close")}
        eyebrow={t("hero.eyebrow")}
        image={HERO_IMAGE}
        imageAlt={t("hero.imageAlt")}
        lead={t("hero.lead")}
        priceLines={[
          formatProductPrice("et1", products("contactForPrice")),
        ]}
        title={t("hero.title")}
        videoUrl={t("hero.video")}
        watchVideoLabel={t("hero.watchVideo")}
      />
      <ProductHighlightsSection
        description={t("overview.description")}
        highlights={highlights}
        label={t("overview.label")}
        title={t("overview.title")}
      />
      {features.map((feature, index) => (
        <ProductFeatureSection
          feature={feature}
          key={feature.title}
          mediaPosition={index % 2 === 0 ? "left" : "right"}
          videoFallback={t("videoFallback")}
        />
      ))}
      <ProductSpecificationsSection
        caption={t("specifications.caption")}
        description={t("specifications.description")}
        image={SPECIFICATIONS_IMAGE}
        imageAlt={t("specifications.imageAlt")}
        label={t("specifications.label")}
        specifications={specifications}
        title={t("specifications.title")}
      />
      <ProductCtaSection
        bookDemoLabel={common("bookDemo")}
        description={t("cta.description")}
        title={t("cta.title")}
      />
    </>
  );
}
