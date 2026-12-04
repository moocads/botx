import { getTranslations } from "next-intl/server";
import { HeroCarousel, type HeroSlide } from "@/components/home/hero-carousel";

const SLIDE_KEYS = ["et1", "mp2000", "gt"] as const;

const SLIDE_CONFIG = {
  et1: {
    id: "et1-series",
    primaryHref: "/products/et1",
    image: "/images/home-slider/pudu-et-series.jpg",
    mobileImage: "/images/home-slider/pudu-et-series-mobile.jpg",
  },
  mp2000: {
    id: "mp2000",
    primaryHref: "/#featured-robots",
    image: "/images/home-slider/pudu-mp2000.jpg",
    mobileImage: "/images/home-slider/pudu-mp2000-mobile.jpg",
  },
  gt: {
    id: "gt-series",
    primaryHref: "/#featured-robots",
    image: "/images/home-slider/pudu-gt-series.jpg",
    mobileImage: "/images/home-slider/pudu-gt-series-mobile.jpg",
  },
} as const;

export async function HeroSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "HomeHero" });
  const slides: HeroSlide[] = SLIDE_KEYS.map((key) => ({
    ...SLIDE_CONFIG[key],
    title: t(`slides.${key}.title`),
    description: t(`slides.${key}.description`),
    primaryLabel: t(`slides.${key}.primaryLabel`),
    secondaryLabel: t(`slides.${key}.secondaryLabel`),
    imageAlt: t(`slides.${key}.imageAlt`),
  }));

  return (
    <HeroCarousel
      slides={slides}
      labels={{
        ariaLabel: t("ariaLabel"),
        chooseSlide: t("chooseSlide"),
        previousSlide: t("previousSlide"),
        nextSlide: t("nextSlide"),
        playCarousel: t("playCarousel"),
        pauseCarousel: t("pauseCarousel"),
        slidePositions: slides.map((_, index) =>
          t("slidePosition", { current: index + 1, total: slides.length }),
        ),
        showSlides: slides.map((slide) => t("showSlide", { title: slide.title })),
      }}
    />
  );
}
