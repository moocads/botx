import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/section";
import type { Locale } from "@/i18n/routing";
import type { CatalogProductContent } from "./catalog-product-content";
import { ProductCtaSection } from "./product-cta-section";
import { ProductFeatureSection } from "./product-feature-section";
import { ProductHeroSection } from "./product-hero-section";
import { ProductHighlightsSection } from "./product-highlights-section";
import { ProductSpecificationsSection } from "./product-specifications-section";

export async function CatalogProductPage({
  locale,
  product,
}: {
  locale: Locale;
  product: CatalogProductContent;
}) {
  const [common, labels] = await Promise.all([
    getTranslations({ locale, namespace: "Common" }),
    getTranslations({ locale, namespace: "CatalogProduct" }),
  ]);
  const mediaPositions = new Map(
    product.blocks
      .filter((block) => block.kind === "feature" && block.feature.media)
      .map((block, index) => [block, index % 2 === 0 ? "left" : "right"] as const),
  );

  return (
    <div className="overflow-x-clip">
      <ProductHeroSection
        bookDemoLabel={common("bookDemo")}
        closeVideoLabel={common("close")}
        eyebrow={product.lead}
        image={product.image}
        imageAlt={product.title}
        lead=""
        locale={locale}
        mobileImage={product.mobileImage}
        notice={product.notice}
        title={product.title}
        videoUrl={product.video}
        watchVideoLabel={labels("watchVideo")}
      />
      {product.blocks.map((block, index) => {
        switch (block.kind) {
          case "feature":
            return (
              <ProductFeatureSection
                feature={block.feature}
                key={index}
                mediaPosition={mediaPositions.get(block) ?? "left"}
                preserveLineBreaks
                videoFallback={labels("videoFallback")}
              />
            );
          case "highlights":
            return <ProductHighlightsSection highlights={block.highlights} key={index} />;
          case "specifications":
            return (
              <ProductSpecificationsSection
                caption={block.title}
                description={block.description ?? ""}
                image={block.image}
                imageAlt={block.title}
                key={index}
                label=""
                preserveLineBreaks
                specifications={block.rows}
                title={block.title}
              />
            );
          case "notes":
            return (
              <Section className="py-8" key={index}>
                <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
                  {block.notes.map((note) => <li key={note}>{note}</li>)}
                </ul>
              </Section>
            );
        }
      })}
      <ProductCtaSection
        bookDemoLabel={common("bookDemo")}
        description={labels("ctaDescription", { product: product.title })}
        locale={locale}
        title={labels("ctaTitle", { product: product.title })}
      />
    </div>
  );
}
