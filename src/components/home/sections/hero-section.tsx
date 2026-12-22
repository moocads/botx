import { getTranslations } from "next-intl/server";
import { HeroCarousel, type HeroSlide } from "@/components/home/hero-carousel";

const SLIDE_CONFIG = [
  {
    id: "cleaning",
    image: "/images/home-slider/commercial-floor-cleaning.jpg",
    models: "CC1, CC1 Pro, CC1 Disc, BG1, BG1 Pro, ET1",
  },
  {
    id: "sweeping",
    image: "/images/home-slider/commercial-sweeping-vacuuming-robot.jpg",
    models: "MT1, MT1 Vac, MT1 Max",
  },
  {
    id: "humanoid",
    image: "/images/home-slider/humanoid-quadruped.jpg",
    models: "D9, D7, D5, D5-W, FlashBot Arm",
  },
  {
    id: "mowers",
    image: "/images/home-slider/lawn-mowers.jpg",
    models: "GT7, GT5, GT3, TOMO S",
  },
  {
    id: "delivery",
    image: "/images/home-slider/hospitality-indoor-delivery.jpg",
    models: "BellaBot Pro, PuduBot 2, FlashBot, KettyBot",
  },
  {
    id: "transport",
    image: "/images/home-slider/industrial-transport-robot.jpg",
    models: "T150, T300, T600, T600 Underride, MP2000",
  },
] as const;

export async function HeroSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "HomeHero" });
  const slides: HeroSlide[] = SLIDE_CONFIG.map((slide) => ({
    ...slide,
    title: t(`slides.${slide.id}`),
  }));

  return (
    <HeroCarousel
      slides={slides}
      labels={{
        viewProducts: t("viewProducts"),
        requestQuote: t("requestQuote"),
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
