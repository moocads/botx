import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import type { Locale } from "@/i18n/routing";

const BOOK_DEMO_BANNER_VIDEO = "https://cdn.pudutech.com/banner_33c7613621.mp4";

export async function BookDemoHeroSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "BookDemo" });

  return (
    <section className="relative min-h-[520px] overflow-hidden bg-brand-950 text-white">
      <video
        aria-hidden="true"
        autoPlay
        className="absolute inset-0 size-full object-cover"
        loop
        muted
        playsInline
        preload="metadata"
        tabIndex={-1}
      >
        <source src={BOOK_DEMO_BANNER_VIDEO} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-neutral-950/60" />

      <Container className="relative z-10 flex min-h-[520px] items-end py-16">
        <Reveal className="max-w-3xl">
          <h1 className="text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {t("eyebrow")}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl">
            {t("bannerDescription")}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
