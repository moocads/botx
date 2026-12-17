"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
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
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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

const MOBILE_INDUSTRY_COUNT = 6;
const MOBILE_WHEEL_SCROLL_END_MS = 160;

export function IndustriesShowcase({ items, intro, labels }: IndustriesShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const mobileItems = items.slice(0, MOBILE_INDUSTRY_COUNT);
  const activeItems = isMobile ? mobileItems : items;
  const normalizedActiveIndex = activeItems.length > 0 ? activeIndex % activeItems.length : 0;
  const activeItem = activeItems[normalizedActiveIndex] ?? activeItems[0];

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 1023px)");
    const updateViewport = () => setIsMobile(mobileQuery.matches);

    updateViewport();
    mobileQuery.addEventListener("change", updateViewport);
    return () => mobileQuery.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    if (isMobile || activeItems.length < 2 || reduceMotion || isPaused || isInteracting) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % activeItems.length);
    }, INDUSTRY_SHOWCASE.autoplayMs);

    return () => window.clearTimeout(timer);
  }, [activeIndex, activeItems.length, isInteracting, isMobile, isPaused, reduceMotion]);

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

        <div className="mt-12 hidden pb-2 lg:block">
          <div className="grid min-w-3xl grid-cols-5 gap-3 lg:min-w-0">
            {items.map((item, index) => {
              const Icon = INDUSTRY_ICONS[item.key];
              const isActive = index === normalizedActiveIndex;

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

        <MobileIndustryWheel
          activeIndex={normalizedActiveIndex}
          items={mobileItems}
          labels={labels}
          reduceMotion={reduceMotion}
          onInteractionChange={setIsInteracting}
          onSelect={setActiveIndex}
        />
      </div>

      <div
        id="active-industry-panel"
        aria-live={isPaused || reduceMotion ? "polite" : "off"}
        className="overflow-hidden bg-card lg:mt-8"
      >
        <AnimatePresence initial={false}>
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
                  className="hidden lg:inline-flex"
                >
                  {isPaused ? <Play aria-hidden="true" /> : <CirclePause aria-hidden="true" />}
                </Button>
              </div>
              <p className="mt-4 leading-7 text-muted-foreground">{activeItem.description}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function formatIndustryLabel(template: string, industry: string) {
  return template.replace("{industry}", industry);
}

type MobileIndustryWheelProps = {
  activeIndex: number;
  items: IndustryItem[];
  labels: IndustriesShowcaseLabels;
  reduceMotion: boolean | null;
  onInteractionChange: (isInteracting: boolean) => void;
  onSelect: (index: number) => void;
};

function MobileIndustryWheel({
  activeIndex,
  items,
  labels,
  reduceMotion,
  onInteractionChange,
  onSelect,
}: MobileIndustryWheelProps) {
  const wheelRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const scrollEndTimerRef = useRef<number | null>(null);
  const isUserScrollingRef = useRef(false);
  const programmaticTargetRef = useRef<number | null>(null);

  const scrollToItem = useCallback(
    (index: number) => {
      const wheel = wheelRef.current;
      const targetButton = itemRefs.current[index];
      if (!wheel || !targetButton) return;

      const targetScrollTop =
        targetButton.offsetTop - (wheel.clientHeight - targetButton.offsetHeight) / 2;

      if (Math.abs(wheel.scrollTop - targetScrollTop) < 1) return;

      programmaticTargetRef.current = index;
      isUserScrollingRef.current = false;
      onInteractionChange(true);
      wheel.scrollTo({
        top: targetScrollTop,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    },
    [onInteractionChange, reduceMotion],
  );

  useEffect(() => {
    if (isUserScrollingRef.current) return;
    scrollToItem(activeIndex);
  }, [activeIndex, scrollToItem]);

  useEffect(
    () => () => {
      if (scrollEndTimerRef.current !== null) {
        window.clearTimeout(scrollEndTimerRef.current);
      }
    },
    [],
  );

  const handleScroll = () => {
    const wheel = wheelRef.current;
    if (!wheel) return;

    if (programmaticTargetRef.current === null) {
      isUserScrollingRef.current = true;
      onInteractionChange(true);

      const viewportCenter = wheel.scrollTop + wheel.clientHeight / 2;
      let nearestIndex = activeIndex;
      let nearestDistance = Number.POSITIVE_INFINITY;

      itemRefs.current.forEach((button, index) => {
        if (!button) return;
        const buttonCenter = button.offsetTop + button.offsetHeight / 2;
        const distance = Math.abs(buttonCenter - viewportCenter);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });

      if (nearestIndex !== activeIndex) onSelect(nearestIndex);
    }

    if (scrollEndTimerRef.current !== null) {
      window.clearTimeout(scrollEndTimerRef.current);
    }
    scrollEndTimerRef.current = window.setTimeout(() => {
      programmaticTargetRef.current = null;
      isUserScrollingRef.current = false;
      onInteractionChange(false);
    }, MOBILE_WHEEL_SCROLL_END_MS);
  };

  return (
    <div
      className="relative mt-12 h-80 overflow-hidden perspective-normal lg:hidden"
      role="region"
      aria-label={labels.ariaLabel}
    >
      <div
        ref={wheelRef}
        className={cn(
          "industry-wheel-scrollbar absolute inset-0 z-10 snap-y snap-mandatory overflow-y-auto overscroll-contain perspective-normal",
          reduceMotion ? "scroll-auto" : "scroll-smooth",
        )}
        onScroll={handleScroll}
        onTouchStart={() => {
          programmaticTargetRef.current = null;
          isUserScrollingRef.current = true;
          onInteractionChange(true);
        }}
      >
        <div className="flex flex-col items-center gap-2 py-32 transform-3d">
          {items.map((item, index) => {
            const Icon = INDUSTRY_ICONS[item.key];
            const offset = index - activeIndex;
            const distance = Math.abs(offset);
            const isActive = distance === 0;
            const scaleX = isActive ? 1 : distance === 1 ? 0.94 : distance === 2 ? 0.82 : 0.72;
            const scaleY = isActive ? 1 : distance === 1 ? 0.86 : distance === 2 ? 0.72 : 0.62;
            const opacity = isActive ? 1 : distance === 1 ? 0.78 : distance === 2 ? 0.48 : 0.24;
            const rotateX = reduceMotion ? 0 : Math.max(-42, Math.min(42, offset * -16));

            return (
              <motion.button
                ref={(button) => {
                  itemRefs.current[index] = button;
                }}
                key={item.key}
                type="button"
                aria-label={`${formatIndustryLabel(labels.showIndustry, item.name)}. ${formatPosition(labels.position, index + 1, items.length)}`}
                aria-pressed={isActive}
                aria-controls="active-industry-panel"
                onClick={() => {
                  scrollToItem(index);
                  onSelect(index);
                }}
                className={cn(
                  "flex h-16 w-full max-w-sm shrink-0 snap-center snap-always origin-center items-center gap-4 rounded-xl border px-4 text-left shadow-soft transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-soft-lg"
                    : "border-border bg-card text-foreground",
                )}
                animate={{
                  opacity: reduceMotion ? 1 : opacity,
                  rotateX,
                  scaleX,
                  scaleY: reduceMotion && !isActive ? 0.92 : scaleY,
                  z: reduceMotion ? 0 : distance * -72,
                }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 300, damping: 32, mass: 0.8 }
                }
              >
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-300",
                    isActive
                      ? "bg-primary-foreground/15 text-primary-foreground"
                      : "bg-primary/10 text-primary",
                  )}
                >
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.7} />
                </span>
                <span className="text-sm leading-5 font-semibold text-balance">{item.name}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-16 bg-linear-to-b from-background to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-linear-to-t from-background to-transparent" />
    </div>
  );
}

function formatPosition(template: string, current: number, total: number) {
  return template.replace("{current}", String(current)).replace("{total}", String(total));
}
