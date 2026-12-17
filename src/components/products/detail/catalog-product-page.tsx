import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/section";
import type { Locale } from "@/i18n/routing";
import { ProductJsonLd } from "@/lib/localized-metadata";
import {
  catalogProductPriceIds,
  formatProductPrice,
} from "@/lib/product-pricing";
import { bg1ModelImages, type CatalogProductSlug } from "@/lib/product-routes";
import type { CatalogProductContent } from "./catalog-product-content";
import { ProductCtaSection } from "./product-cta-section";
import { ProductFeatureSection } from "./product-feature-section";
import { ProductHeroSection } from "./product-hero-section";
import { ProductHighlightsSection } from "./product-highlights-section";
import { ProductSpecificationsSection } from "./product-specifications-section";

export async function CatalogProductPage({
  locale,
  product,
  slug,
}: {
  locale: Locale;
  product: CatalogProductContent;
  slug: CatalogProductSlug;
}) {
  const [common, labels, products] = await Promise.all([
    getTranslations({ locale, namespace: "Common" }),
    getTranslations({ locale, namespace: "CatalogProduct" }),
    getTranslations({ locale, namespace: "Products" }),
  ]);
  const priceIds = catalogProductPriceIds[slug];
  const priceLines = priceIds.map((productId) => {
    const price = formatProductPrice(productId, products("contactForPrice"));
    return priceIds.length > 1
      ? `${products(`products.${productId}.name`)} — ${price}`
      : price;
  });
  const models = priceIds.map((id) => {
    if (id === "bg1" || id === "bg1Pro") {
      return {
        id,
        name: products(`products.${id}.name`),
        description: products(`products.${id}.description`),
        image: bg1ModelImages[id],
      };
    }
    return { id, name: product.title, description: product.lead, image: product.image };
  });
  const mediaPositions = new Map(
    product.blocks
      .filter((block) => block.kind === "feature" && block.feature.media)
      .map((block, index) => [block, index % 2 === 0 ? "left" : "right"] as const),
  );

  return (
    <div className="overflow-x-clip">
      <ProductJsonLd
        description={product.lead}
        locale={locale}
        models={models}
        pathname={`/products/${slug}`}
        title={product.title}
      />
      <ProductHeroSection
        bookDemoLabel={common("bookDemo")}
        closeVideoLabel={common("close")}
        eyebrow={product.lead}
        image={product.image}
        imageAlt={product.title}
        imageFit={product.heroFit}
        lead=""
        locale={locale}
        mobileImage={product.mobileImage}
        notice={product.notice}
        priceLines={priceLines}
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
          default:
            throw new Error(`Invalid catalog block at position ${index + 1} for ${locale}/${slug}`);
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
