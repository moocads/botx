import Image from "next/image";
import { Link } from "@/i18n/navigation";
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
  lead: string;
  title: string;
  videoUrl: string;
  watchVideoLabel: string;
};

export function ProductHeroSection({
  bookDemoLabel,
  closeVideoLabel,
  eyebrow,
  image,
  imageAlt,
  lead,
  title,
  videoUrl,
  watchVideoLabel,
}: ProductHeroSectionProps) {
  return (
    <section className="relative grid min-h-[calc(100dvh-4rem)] items-center overflow-hidden bg-brand-950 text-white">
      <Image
        alt={imageAlt}
        fill
        preload
        sizes="100vw"
        src={image}
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-neutral-950/55" />
      <Container className="relative z-10 py-16 text-center">
        <p className="mb-4 text-sm font-semibold tracking-widest uppercase">{eyebrow}</p>
        <h1 className="text-6xl font-bold tracking-tighter text-balance sm:text-5xl lg:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-xl leading-8 text-white/85">{lead}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ProductWatchVideoButton
            closeLabel={closeVideoLabel}
            label={watchVideoLabel}
            videoUrl={videoUrl}
          />
          <Link
            href={siteConfig.bookDemoPath}
            className={buttonVariants({ variant: "light", size: "lg" })}
          >
            {bookDemoLabel}
          </Link>
        </div>
      </Container>
    </section>
  );
}
