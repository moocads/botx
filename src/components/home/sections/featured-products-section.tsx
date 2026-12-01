import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Reveal } from "@/components/motion/reveal";
import { FeaturedProductCard } from "@/components/home/featured-product-card";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { STAGGER_CHILDREN } from "@/lib/motion";
import { siteConfig } from "@/lib/site-config";

const PRODUCT_KEYS = ["mt1", "cc1", "t300"] as const;

const PRODUCT_VIDEO_SOURCES: Record<(typeof PRODUCT_KEYS)[number], string> = {
  mt1: "https://cdn.pudutech.com/_52ee0d8785.mp4",
  cc1: "https://cdn.pudutech.com/puducc1_en_ec4c1c8f24.mp4",
  t300: "https://cdn.pudutech.com/official-website/pudut300/t300_en.mp4",
};

export async function FeaturedProductsSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Featured" });
  return (
    <Section id="featured-robots" className="bg-muted">
      <SectionHeading
        label={t("label")}
        title={t("title")}
        description={t("description")}
        className="mb-12"
      />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {PRODUCT_KEYS.map((key, index) => (
          <Reveal key={key} delay={index * STAGGER_CHILDREN}>
            <FeaturedProductCard
              name={t(`products.${key}.name`)}
              category={t(`products.${key}.category`)}
              description={t(`products.${key}.description`)}
              href={siteConfig.bookDemoPath}
              locale={locale}
              linkLabel={t("viewRobot")}
              video={PRODUCT_VIDEO_SOURCES[key]}
            />
          </Reveal>
        ))}
      </div>
      <Link
        href="/#products"
        locale={locale === routing.defaultLocale ? undefined : locale}
        className={buttonVariants({ variant: "outline", size: "lg", className: "mt-8" })}
      >
        {t("viewAll")}
        <ArrowRight aria-hidden="true" />
      </Link>
    </Section>
  );
}
