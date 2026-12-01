"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, CirclePause, Play } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

export type HeroSlide = {
  id: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: "/products/et1" | "/#featured-robots";
  secondaryLabel: string;
  image: string;
  imageAlt: string;
};

type CarouselLabels = {
  ariaLabel: string;
  chooseSlide: string;
  previousSlide: string;
  nextSlide: string;
  playCarousel: string;
  pauseCarousel: string;
  slidePositions: string[];
  showSlides: string[];
};

export function HeroCarousel({ slides, labels }: { slides: HeroSlide[]; labels: CarouselLabels }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  const goTo = useCallback(
    (index: number) => setActiveIndex((index + slides.length) % slides.length),
    [slides.length],
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduceMotion(query.matches);
    updatePreference();
    query.addEventListener("change", updatePreference);
    return () => query.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (isPaused || isInteracting || reduceMotion || slides.length < 2) return;
    const timer = window.setInterval(
      () => setActiveIndex((current) => (current + 1) % slides.length),
      5500,
    );
    return () => window.clearInterval(timer);
  }, [isPaused, isInteracting, reduceMotion, slides.length]);

  if (slides.length === 0) return null;

  return (
    <section
      className="relative min-h-[calc(80dvh-5rem)] overflow-hidden text-white"
      aria-roledescription="carousel"
      aria-label={labels.ariaLabel}
      onFocus={() => setIsInteracting(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsInteracting(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") goTo(activeIndex - 1);
        if (event.key === "ArrowRight") goTo(activeIndex + 1);
      }}
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
    >
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;
        const Heading = index === 0 ? "h1" : "h2";

        return (
          <article
            key={slide.id}
            aria-hidden={!isActive}
            aria-label={labels.slidePositions[index]}
            aria-roledescription="slide"
            className={cn(
              "absolute inset-0 grid items-center transition-opacity duration-700 ease-out",
              isActive ? "z-10 opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <Image
              alt={slide.imageAlt}
              fill
              preload={index === 0}
              sizes="100vw"
              src={slide.image}
              className="object-cover object-[100%_center] md:object-center"
            />
     
            <Container className="relative z-10 pb-16 pt-12">
              <div className="max-w-2xl">
                <Heading className="text-4xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                  {slide.title}
                </Heading>
                <p className="mt-6 max-w-xl text-lg leading-8 text-white/80 sm:text-xl">
                  {slide.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={slide.primaryHref} className={buttonVariants({ size: "lg" })}>
                    {slide.primaryLabel}
                  </Link>
                  <Link
                    href={siteConfig.bookDemoPath}
                    className={buttonVariants({ variant: "light", size: "lg" })}
                  >
                    {slide.secondaryLabel}
                  </Link>
                </div>
              </div>
            </Container>
          </article>
        );
      })}

      <Container className="absolute inset-x-0 bottom-6 z-20 flex items-center justify-between">
        <div className="flex items-center gap-2" role="tablist" aria-label={labels.chooseSlide}>
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-label={labels.showSlides[index]}
              aria-selected={index === activeIndex}
              onClick={() => goTo(index)}
              className={cn(
                "h-1 rounded-full bg-white/40 transition-all duration-300",
                index === activeIndex ? "w-12 bg-white" : "w-8",
              )}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            aria-label={labels.previousSlide}
            onClick={() => goTo(activeIndex - 1)}
            className="border-white/30 bg-neutral-950/50 text-white hover:bg-white hover:text-neutral-950"
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label={isPaused ? labels.playCarousel : labels.pauseCarousel}
            onClick={() => setIsPaused((current) => !current)}
            className="border-white/30 bg-neutral-950/50 text-white hover:bg-white hover:text-neutral-950"
          >
            {isPaused ? <Play aria-hidden="true" /> : <CirclePause aria-hidden="true" />}
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label={labels.nextSlide}
            onClick={() => goTo(activeIndex + 1)}
            className="border-white/30 bg-neutral-950/50 text-white hover:bg-white hover:text-neutral-950"
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
