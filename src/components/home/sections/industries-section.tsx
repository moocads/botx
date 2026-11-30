import { getTranslations } from "next-intl/server";
import {
  IndustriesShowcase,
  type IndustryItem,
  type IndustryKey,
} from "@/components/home/industries-showcase";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";

const INDUSTRIES: { key: IndustryKey; image: string }[] = [
  { key: "foodAndBeverage", image: "/images/industries/food-and-beverage.webp" },
  { key: "retail", image: "/images/industries/retail.webp" },
  { key: "hospitality", image: "/images/industries/hospitality.webp" },
  { key: "industrialLogistics", image: "/images/industries/industrial-logistics.webp" },
  { key: "healthcare", image: "/images/industries/healthcare.webp" },
  { key: "transportation", image: "/images/industries/transportation.webp" },
  { key: "entertainmentSports", image: "/images/industries/entertainment-sports.webp" },
  { key: "propertyServices", image: "/images/industries/property-services.webp" },
  { key: "education", image: "/images/industries/education.webp" },
  { key: "publicService", image: "/images/industries/public-service.webp" },
];

export async function IndustriesSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "Industries" });
  const items: IndustryItem[] = INDUSTRIES.map(({ key, image }) => ({
    key,
    image,
    name: t(`items.${key}.name`),
    description: t(`items.${key}.description`),
    imageAlt: t(`items.${key}.imageAlt`),
  }));

  return (
    <Section id="industries" className="overflow-hidden">
      <Reveal>
        <IndustriesShowcase
          items={items}
          intro={{
            label: t("label"),
            title: t("title"),
            description: t("description"),
          }}
          labels={{
            ariaLabel: t("carouselLabel"),
            pauseCarousel: t("pauseCarousel"),
            playCarousel: t("playCarousel"),
            position: t.raw("position"),
            showIndustry: t.raw("showIndustry"),
          }}
        />
      </Reveal>
    </Section>
  );
}
