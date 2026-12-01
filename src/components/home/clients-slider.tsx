"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, CirclePause, Play } from "lucide-react";
import { motion, useReducedMotion, type PanInfo } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ClientLogo = {
  name: string;
  src: string;
};

type ClientsSliderLabels = {
  ariaLabel: string;
  previousSlide: string;
  nextSlide: string;
  playSlider: string;
  pauseSlider: string;
  slidePosition: string;
  showSlide: string;
};

type ClientsSliderProps = {
  clients: ClientLogo[];
  labels: ClientsSliderLabels;
};

const AUTOPLAY_INTERVAL_MS = 4500;
const SWIPE_THRESHOLD_PX = 50;
/** Desktop: 6 columns × 2 rows */
const DESKTOP_ITEMS_PER_PAGE = 15;
const TABLET_ITEMS_PER_PAGE = 6;
const MOBILE_ITEMS_PER_PAGE = 4;

export function ClientsSlider({ clients, labels }: ClientsSliderProps) {
  const [itemsPerPage, setItemsPerPage] = useState(DESKTOP_ITEMS_PER_PAGE);
  const [currentPage, setCurrentPage] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const pageCount = Math.max(1, Math.ceil(clients.length / itemsPerPage));
  const activePage = Math.min(currentPage, pageCount - 1);
  // Always 2 rows: 12→6 cols, 6→3 cols, 4→2 cols
  const columnsPerRow = itemsPerPage / 3;

  const goTo = useCallback(
    (page: number) => {
      setCurrentPage((page + pageCount) % pageCount);
    },
    [pageCount],
  );

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const tabletQuery = window.matchMedia("(min-width: 640px)");
    const updateItemsPerPage = () => {
      if (desktopQuery.matches) setItemsPerPage(DESKTOP_ITEMS_PER_PAGE);
      else if (tabletQuery.matches) setItemsPerPage(TABLET_ITEMS_PER_PAGE);
      else setItemsPerPage(MOBILE_ITEMS_PER_PAGE);
    };

    updateItemsPerPage();
    desktopQuery.addEventListener("change", updateItemsPerPage);
    tabletQuery.addEventListener("change", updateItemsPerPage);

    return () => {
      desktopQuery.removeEventListener("change", updateItemsPerPage);
      tabletQuery.removeEventListener("change", updateItemsPerPage);
    };
  }, []);

  useEffect(() => {
    if (pageCount < 2 || reduceMotion || isPaused || isInteracting) return;

    const timer = window.setInterval(() => {
      setCurrentPage((page) => (page + 1) % pageCount);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isInteracting, isPaused, pageCount, reduceMotion]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x <= -SWIPE_THRESHOLD_PX) goTo(activePage + 1);
    if (info.offset.x >= SWIPE_THRESHOLD_PX) goTo(activePage - 1);
  };

  return (
    <div
      className="mt-12"
      role="region"
      aria-label={labels.ariaLabel}
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocusCapture={() => setIsInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsInteracting(false);
      }}
    >
      <div className="overflow-hidden">
        <motion.div
          className="flex cursor-grab active:cursor-grabbing"
          animate={{ x: `-${activePage * 100}%` }}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
          drag={pageCount > 1 ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.08}
          onDragEnd={handleDragEnd}
        >
          {Array.from({ length: pageCount }, (_, pageIndex) => {
            const pageClients = clients.slice(
              pageIndex * itemsPerPage,
              pageIndex * itemsPerPage + itemsPerPage,
            );

            return (
              <div
                key={pageClients[0]?.src ?? pageIndex}
                className="grid w-full min-w-full shrink-0 basis-full gap-3 sm:gap-4"
                style={{ gridTemplateColumns: `repeat(${columnsPerRow}, minmax(0, 1fr))` }}
                aria-hidden={pageIndex !== activePage}
                aria-label={formatLabel(labels.slidePosition, pageIndex + 1, pageCount)}
              >
                {pageClients.map((client) => (
                  <div
                    key={client.src}
                    className="grid min-h-24 place-items-center rounded-xl bg-card p-2 sm:min-h-28 dark:bg-white"
                  >
                    <Image
                      src={client.src}
                      alt={client.name}
                      width={375}
                      height={141}
                      sizes="(min-width: 1024px) 12vw, (min-width: 640px) 28vw, 44vw"
                      className="h-16 w-full object-contain sm:h-20"
                    />
                  </div>
                ))}
              </div>
            );
          })}
        </motion.div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          aria-label={labels.previousSlide}
          onClick={() => goTo(activePage - 1)}
        >
          <ChevronLeft aria-hidden="true" />
        </Button>
        <div className="flex items-center gap-2">
          {Array.from({ length: pageCount }, (_, pageIndex) => (
            <button
              key={pageIndex}
              type="button"
              aria-label={formatLabel(labels.showSlide, pageIndex + 1, pageCount)}
              aria-current={pageIndex === activePage ? "true" : undefined}
              onClick={() => goTo(pageIndex)}
              className={cn(
                "h-2 rounded-full bg-border transition-all duration-300 ease-out",
                pageIndex === activePage ? "w-8 bg-primary" : "w-2 hover:bg-primary/60",
              )}
            />
          ))}
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          aria-label={labels.nextSlide}
          onClick={() => goTo(activePage + 1)}
        >
          <ChevronRight aria-hidden="true" />
        </Button>
        {/* <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={isPaused ? labels.playSlider : labels.pauseSlider}
          onClick={() => setIsPaused((paused) => !paused)}
        >
          {isPaused ? <Play aria-hidden="true" /> : <CirclePause aria-hidden="true" />}
        </Button> */}
      </div>
    </div>
  );
}

function formatLabel(template: string, current: number, total: number) {
  return template.replace("{current}", String(current)).replace("{total}", String(total));
}
