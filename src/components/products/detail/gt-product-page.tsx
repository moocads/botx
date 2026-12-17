import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { ProductJsonLd } from "@/lib/localized-metadata";
import {
  formatProductPrice,
  type ProductId,
} from "@/lib/product-pricing";
import { ProductCtaSection } from "./product-cta-section";
import { ProductFeatureSection } from "./product-feature-section";
import { ProductHeroSection } from "./product-hero-section";
import { ProductHighlightsSection } from "./product-highlights-section";
import { ProductSpecificationsSection } from "./product-specifications-section";
import type {
  ProductFeature,
  ProductHighlight,
  ProductSpecification,
} from "./product-types";

type GtProductNamespace = "Gt7" | "Gt5" | "Gt3";

const productIdByNamespace: Record<GtProductNamespace, ProductId> = {
  Gt7: "gt7",
  Gt5: "gt5",
  Gt3: "gt3",
};

type GtProductPageProps = {
  heroImage: string;
  locale: Locale;
  mobileHeroImage: string;
  namespace: GtProductNamespace;
  specificationsImage: string;
};

export async function GtProductPage({
  heroImage,
  locale,
  mobileHeroImage,
  namespace,
  specificationsImage,
}: GtProductPageProps) {
  setRequestLocale(locale);
  const [t, common, products] = await Promise.all([
    getTranslations({ locale, namespace }),
    getTranslations({ locale, namespace: "Common" }),
    getTranslations({ locale, namespace: "Products" }),
  ]);
  const features = t.raw("features") as ProductFeature[];
  const highlights = t.raw("highlights") as ProductHighlight[];
  const specifications = t.raw("specifications.rows") as ProductSpecification[];
  const productId = productIdByNamespace[namespace];
  const title = t("hero.title");
  const eyebrow = t("hero.eyebrow");
  const lead = t("hero.lead");
  const description = lead || eyebrow;

  return (
    <>
      <ProductJsonLd
        description={description}
        locale={locale}
        models={[{ id: productId, name: title, description, image: heroImage }]}
        pathname={`/products/${productId}`}
        title={title}
      />
      <ProductHeroSection
        bookDemoLabel={common("bookDemo")}
        closeVideoLabel={common("close")}
        eyebrow={eyebrow}
        image={heroImage}
        imageAlt={t("hero.imageAlt")}
        lead={lead}
        mobileImage={mobileHeroImage}
        priceLines={[
          formatProductPrice(
            productId,
            products("contactForPrice"),
          ),
        ]}
        title={title}
        videoUrl={t("hero.video")}
        watchVideoLabel={t("hero.watchVideo")}
      />
      <ProductHighlightsSection highlights={highlights} />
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
        image={specificationsImage}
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
