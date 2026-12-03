import Image from "next/image";
import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/layout/section";
import { cn } from "@/lib/utils";
import type { ProductFeature, ProductMedia } from "./product-types";

type ProductFeatureSectionProps = {
  feature: ProductFeature;
  mediaPosition: "left" | "right";
  preserveLineBreaks?: boolean;
  videoFallback: string;
};

function FeatureMedia({ media, videoFallback }: { media: ProductMedia; videoFallback: string }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted shadow-soft">
      {media.type === "video" ? (
        <video
          aria-label={media.alt || undefined}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="size-full object-cover"
        >
          <source src={media.src} type={media.src.endsWith(".mov") ? undefined : "video/mp4"} />
          {videoFallback}
        </video>
      ) : (
        <Image
          alt={media.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          src={media.src}
          className={cn(
            "transition-transform duration-300 ease-out hover:scale-105",
            media.src.endsWith(".svg") ? "object-contain p-8" : "object-cover",
          )}
        />
      )}
    </div>
  );
}

export function ProductFeatureSection({
  feature,
  mediaPosition,
  preserveLineBreaks,
  videoFallback,
}: ProductFeatureSectionProps) {
  const mediaDirection = mediaPosition === "left" ? "left" : "right";
  const copyDirection = mediaPosition === "left" ? "right" : "left";
  const { media } = feature;

  return (
    <Section>
      <div className={cn(
        "grid grid-cols-1 items-center gap-12 lg:gap-16",
        media ? "lg:grid-cols-2" : "max-w-3xl",
      )}>
        {media ? (
          <Reveal direction={mediaDirection} className={cn(mediaPosition === "right" && "lg:order-2")}>
            <div className={feature.gallery ? "space-y-4" : undefined}>
              <FeatureMedia media={media} videoFallback={videoFallback} />
              {feature.gallery?.map((item) => (
                <FeatureMedia key={item.src} media={item} videoFallback={videoFallback} />
              ))}
            </div>
          </Reveal>
        ) : null}
        <Reveal direction={copyDirection}>
          <div>
            {feature.eyebrow ? (
              <p className="mb-3 text-sm font-semibold tracking-widest text-primary uppercase">
                {feature.eyebrow}
              </p>
            ) : null}
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {feature.title}
            </h2>
            {feature.description ? (
              <p className={cn("mt-6 text-lg leading-8 text-muted-foreground", preserveLineBreaks && "whitespace-pre-line")}>
                {feature.description}
              </p>
            ) : null}
            {feature.stats ? (
              <dl className="mt-8 grid grid-cols-2 gap-6">
                {feature.stats.map((stat) => (
                  <div key={stat.label} className="border-l-2 border-primary pl-4">
                    <dt className="text-2xl font-semibold">{stat.value}</dt>
                    <dd className="mt-2 text-sm text-muted-foreground">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {feature.bullets ? (
              <ul className="mt-8 space-y-4">
                {feature.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                    <span className="leading-7">{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {feature.link ? (
              <a className="mt-6 inline-block font-medium text-primary underline underline-offset-4" href={feature.link.href}>
                {feature.link.label}
              </a>
            ) : null}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
