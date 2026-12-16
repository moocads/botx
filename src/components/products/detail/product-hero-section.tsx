import Image, { getImageProps } from "next/image";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { ProductWatchVideoButton } from "./product-watch-video-button";

type ProductHeroSectionProps = {
  bookDemoLabel: string;
  closeVideoLabel: string;
  eyebrow: string;
  image: string;
  imageAlt: string;
  imageFit?: "contain";
  lead: string;
  locale?: Locale;
  mobileImage?: string;
  notice?: string;
  priceLines: readonly string[];
  title: string;
  videoUrl?: string;
  watchVideoLabel: string;
};

export function ProductHeroSection({
  bookDemoLabel,
  closeVideoLabel,
  eyebrow,
  image,
  imageAlt,
  imageFit,
  lead,
  locale,
  mobileImage,
  notice,
  priceLines,
  title,
  videoUrl,
  watchVideoLabel,
}: ProductHeroSectionProps) {
  const imageClassName = imageFit === "contain"
    ? "object-contain object-center p-8"
    : "object-cover object-center";
  const responsiveHero = mobileImage
    ? {
        desktop: getImageProps({
          alt: imageAlt,
          height: 1080,
          sizes: "100vw",
          src: image,
          width: 1920,
        }).props.srcSet,
        mobile: getImageProps({
          alt: imageAlt,
          height: 1334,
          sizes: "100vw",
          src: mobileImage,
          width: 750,
        }).props,
      }
    : null;

  return (
    <section className="relative grid min-h-[calc(100dvh-4rem)] items-center overflow-hidden bg-brand-950 text-white">
      {responsiveHero ? (
        <picture className="absolute inset-0">
          <source media="(min-width: 640px)" srcSet={responsiveHero.desktop} />
          <img
            {...responsiveHero.mobile}
            alt={imageAlt}
            fetchPriority="high"
            className={`size-full ${imageClassName}`}
          />
        </picture>
      ) : (
        <Image
          alt={imageAlt}
          fill
          preload
          sizes="100vw"
          src={image}
          className={imageClassName}
        />
      )}
      <div className="absolute inset-0 bg-neutral-950/55" />
      <Container className="relative z-10 py-16 text-center">
        <p className="mb-4 text-sm font-semibold tracking-widest uppercase">{eyebrow}</p>
        <h1 className="text-6xl font-bold tracking-tighter text-balance sm:text-5xl lg:text-5xl">
          {title}
        </h1>
        <div className="mt-4 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-6">
          {priceLines.map((priceLine) => (
            <p className="text-xl font-light tracking-tight" key={priceLine}>
              {priceLine}
            </p>
          ))}
        </div>
        {notice ? (
          <p className="mt-4 inline-flex rounded-full border border-white/35 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
            {notice}
          </p>
        ) : null}
        {lead ? (
          <p className="mx-auto mt-6 max-w-xl text-xl leading-8 text-white/85">{lead}</p>
        ) : null}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {videoUrl ? (
            <ProductWatchVideoButton
              closeLabel={closeVideoLabel}
              label={watchVideoLabel}
              videoUrl={videoUrl}
            />
          ) : null}
          <Link
            href={siteConfig.bookDemoPath}
            locale={locale === routing.defaultLocale ? undefined : locale}
            className={buttonVariants({ variant: "light", size: "lg" })}
          >
            {bookDemoLabel}
          </Link>
        </div>
      </Container>
    </section>
  );
}
