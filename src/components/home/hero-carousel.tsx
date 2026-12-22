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
  image: string;
  models: string;
};

type CarouselLabels = {
  viewProducts: string;
  requestQuote: string;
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
      className="relative grid overflow-hidden bg-black text-white lg:min-h-[calc(80dvh-5rem)]"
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
        return (
          <article
            key={slide.id}
            aria-hidden={!isActive}
            inert={!isActive}
            aria-label={labels.slidePositions[index]}
            aria-roledescription="slide"
            className={cn(
              "relative col-start-1 row-start-1 flex flex-col transition-opacity duration-700 ease-out lg:justify-center",
              isActive ? "z-10 opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <div className="relative order-last mx-auto mt-auto aspect-[10/9] w-full max-w-[30rem] lg:absolute lg:inset-0 lg:aspect-auto lg:max-w-none">
              <Image
                src={slide.image}
                alt=""
                width={4000}
                height={1800}
                sizes="(min-width: 1024px) 100vw, (min-width: 480px) 960px, 200vw"
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : undefined}
                className="absolute inset-0 size-full object-cover object-right"
              />
              <div className="absolute inset-0 bg-linear-to-b from-black via-transparent via-20% to-black/40 lg:bg-linear-to-r lg:from-black/75 lg:via-black/15 lg:via-45% lg:to-transparent" />
            </div>

            <Container className="relative z-10 pb-4 pt-8 lg:pb-16 lg:pt-12">
              <div className="mx-auto max-w-xl text-center lg:mx-0 lg:w-1/2 lg:text-left">
                <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl xl:text-5xl">
                  {slide.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/80 lg:mt-6 lg:text-xl">
                  {slide.models}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3 lg:mt-8 lg:justify-start">
                  <Link href="/products" className={buttonVariants({ size: "lg" })}>
                    {labels.viewProducts}
                  </Link>
                  <Link
                    href={siteConfig.bookDemoPath}
                    className={buttonVariants({ variant: "light", size: "lg" })}
                  >
                    {labels.requestQuote}
                  </Link>
                </div>
              </div>
            </Container>
          </article>
        );
      })}

      <Container className="z-20 flex items-center justify-between gap-2 py-4 lg:absolute lg:inset-x-0 lg:bottom-6 lg:py-0">
        <div className="flex items-center gap-1 sm:gap-2" role="tablist" aria-label={labels.chooseSlide}>
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-label={labels.showSlides[index]}
              aria-selected={index === activeIndex}
              onClick={() => goTo(index)}
              className="grid h-8 place-items-center"
            >
              <span className={cn(
                "h-1 rounded-full transition-all duration-300",
                index === activeIndex ? "w-6 bg-white sm:w-12" : "w-4 bg-white/40 sm:w-8",
              )} />
            </button>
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
