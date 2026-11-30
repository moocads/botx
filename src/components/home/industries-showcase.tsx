"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Building2,
  BusFront,
  CirclePause,
  GraduationCap,
  HeartPulse,
  Hotel,
  Landmark,
  Play,
  ShoppingBag,
  Trophy,
  Utensils,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { INDUSTRY_SHOWCASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type IndustryKey =
  | "foodAndBeverage"
  | "retail"
  | "hospitality"
  | "industrialLogistics"
  | "healthcare"
  | "transportation"
  | "entertainmentSports"
  | "propertyServices"
  | "education"
  | "publicService";

export type IndustryItem = {
  key: IndustryKey;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

type IndustriesShowcaseLabels = {
  ariaLabel: string;
  pauseCarousel: string;
  playCarousel: string;
  position: string;
  showIndustry: string;
};

type IndustriesShowcaseProps = {
  items: IndustryItem[];
  intro: {
    label: string;
    title: string;
    description: string;
  };
  labels: IndustriesShowcaseLabels;
};

const INDUSTRY_ICONS: Record<IndustryKey, LucideIcon> = {
  foodAndBeverage: Utensils,
  retail: ShoppingBag,
  hospitality: Hotel,
  industrialLogistics: Warehouse,
  healthcare: HeartPulse,
  transportation: BusFront,
  entertainmentSports: Trophy,
  propertyServices: Building2,
  education: GraduationCap,
  publicService: Landmark,
};

export function IndustriesShowcase({ items, intro, labels }: IndustriesShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const activeItem = items[activeIndex] ?? items[0];

  useEffect(() => {
    if (items.length < 2 || reduceMotion || isPaused || isInteracting) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, INDUSTRY_SHOWCASE.autoplayMs);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isInteracting, isPaused, items.length, reduceMotion]);

  if (!activeItem) return null;

  return (
    <div
      role="region"
      aria-label={labels.ariaLabel}
      className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start lg:gap-12"
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocusCapture={() => setIsInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsInteracting(false);
      }}
    >
      <div>
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold tracking-widest text-primary uppercase">
            {intro.label}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {intro.title}
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">{intro.description}</p>
        </div>

        <div className="mt-12 pb-2">
          <div className="grid min-w-3xl grid-cols-5 gap-3 lg:min-w-0">
            {items.map((item, index) => {
              const Icon = INDUSTRY_ICONS[item.key];
              const isActive = index === activeIndex;

              return (
                <button
                  key={item.key}
                  type="button"
                  aria-label={formatIndustryLabel(labels.showIndustry, item.name)}
                  aria-pressed={isActive}
                  aria-controls="active-industry-panel"
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "group flex min-h-32 flex-col items-start justify-start rounded-xl border p-4 text-left transition-[color,background-color, translate, transform] duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-soft-lg"
                      : "border-border bg-card text-foreground hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-9 place-items-center rounded-full transition-colors duration-300",
                      isActive
                        ? "bg-primary-foreground/15 text-primary-foreground"
                        : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground",
                    )}
                  >
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.7} />
                  </span>
                  <span className="mt-3 text-sm leading-5 font-semibold text-balance">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        id="active-industry-panel"
        aria-live={isPaused || reduceMotion ? "polite" : "off"}
        className="overflow-hidden bg-card lg:mt-8"
      >
        <motion.div
          key={activeItem.key}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduceMotion ? 0 : INDUSTRY_SHOWCASE.fadeDuration }}
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
            <Image
              src={activeItem.image}
              alt={activeItem.imageAlt}
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover rounded-xl"
            />
          </div>

          <div className="min-h-48 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-6">
              <div>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                  {activeItem.name}
                </h3>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={isPaused ? labels.playCarousel : labels.pauseCarousel}
                onClick={() => setIsPaused((paused) => !paused)}
              >
                {isPaused ? <Play aria-hidden="true" /> : <CirclePause aria-hidden="true" />}
              </Button>
            </div>
            <p className="mt-4 leading-7 text-muted-foreground">{activeItem.description}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function formatIndustryLabel(template: string, industry: string) {
  return template.replace("{industry}", industry);
}

// function formatPosition(template: string, current: number, total: number) {
//   return template.replace("{current}", String(current)).replace("{total}", String(total));
// }
