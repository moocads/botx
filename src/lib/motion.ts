export const EASE_OUT = "easeOut" as const;

export const PAGE_FADE = { duration: 0.5, ease: EASE_OUT } as const;

export const SCROLL_REVEAL = {
  offsetY: 30,
  duration: 0.6,
  viewportAmount: 0.2,
  once: true,
} as const;

export const TWO_COLUMN_OFFSET_X = 40;
export const STAGGER_CHILDREN = 0.1;

export const INDUSTRY_SHOWCASE = {
  autoplayMs: 6000,
  fadeDuration: 0.35,
} as const;

export const INTRO_ANIMATION = {
  fadeStartMs: 1600,
  totalDurationMs: 2000,
  reducedFadeStartMs: 400,
  reducedTotalDurationMs: 600,
  exitDuration: 0.4,
  reducedExitDuration: 0.2,
  wordmarkDelay: 0.08,
  wordmarkDuration: 0.55,
  sloganDelay: 0.72,
  sloganDuration: 0.5,
} as const;
