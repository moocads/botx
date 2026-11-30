import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { BrandsSection } from "@/components/home/sections/brands-section";
import { CategoriesSection } from "@/components/home/sections/categories-section";
import { CtaSection } from "@/components/home/sections/cta-section";
import { FeaturedProductsSection } from "@/components/home/sections/featured-products-section";
import { HeroSection } from "@/components/home/sections/hero-section";
import { IndustriesSection } from "@/components/home/sections/industries-section";
import { ProcessSection } from "@/components/home/sections/process-section";
import { WhyBotxSection } from "@/components/home/sections/why-botx-section";
import { routing } from "@/i18n/routing";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <>
      <HeroSection locale={locale} />
      <BrandsSection locale={locale} />
      <WhyBotxSection locale={locale} />
      <FeaturedProductsSection locale={locale} />
      <IndustriesSection locale={locale} />
      <ProcessSection locale={locale} />
      <CtaSection locale={locale} />
    </>
  );
}
