import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Building2, MapPin } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import type { Locale } from "@/i18n/routing";

export async function AboutHeroSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "About.hero" });

  return (
    <section className="relative overflow-hidden bg-neutral-950 py-16 text-white">
      <Image
        alt=""
        aria-hidden="true"
        className="object-cover object-top"
        fill
        preload
        sizes="100vw"
        src="/images/about-botx-banner.webp"
      />
      <div className="absolute inset-0 bg-neutral-950/60" />
      <Container className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
        <Reveal direction="left">
          <p className="text-sm font-semibold text-white uppercase bg-primary w-fit px-2 py-1 rounded-[10px]">
            {t("label")}
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-white/70">{t("description")}</p>
        </Reveal>
      </Container>
    </section>
  );
}
