import Image from "next/image";
import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/layout/section";
import { cn } from "@/lib/utils";
import type { ProductFeature } from "./product-types";

type ProductFeatureSectionProps = {
  feature: ProductFeature;
  mediaPosition: "left" | "right";
  videoFallback: string;
};

export function ProductFeatureSection({
  feature,
  mediaPosition,
  videoFallback,
}: ProductFeatureSectionProps) {
  const mediaDirection = mediaPosition === "left" ? "left" : "right";
  const copyDirection = mediaPosition === "left" ? "right" : "left";

  return (
    <Section>
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal direction={mediaDirection} className={cn(mediaPosition === "right" && "lg:order-2")}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted shadow-soft">
            {feature.media.type === "video" ? (
              <video
                aria-label={feature.media.alt}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="size-full object-cover"
              >
                <source src={feature.media.src} type="video/mp4" />
                {videoFallback}
              </video>
            ) : (
              <Image
                alt={feature.media.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                src={feature.media.src}
                className="object-cover transition-transform duration-300 ease-out hover:scale-105"
              />
            )}
          </div>
        </Reveal>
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
            <p className="mt-6 text-lg leading-8 text-muted-foreground">{feature.description}</p>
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
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
