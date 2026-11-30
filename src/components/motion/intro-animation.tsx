"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { INTRO_ANIMATION } from "@/lib/motion";

export function IntroAnimation({ label }: { label: string }) {
  const [isVisible, setIsVisible] = useState(true);
  const reduceMotion = useReducedMotion();
  const shouldReduceMotion = Boolean(reduceMotion);

  useEffect(() => {
    document.documentElement.classList.add("intro-active");

    const fadeTimer = window.setTimeout(
      () => setIsVisible(false),
      shouldReduceMotion
        ? INTRO_ANIMATION.reducedFadeStartMs
        : INTRO_ANIMATION.fadeStartMs,
    );
    const completeTimer = window.setTimeout(
      () => document.documentElement.classList.remove("intro-active"),
      shouldReduceMotion
        ? INTRO_ANIMATION.reducedTotalDurationMs
        : INTRO_ANIMATION.totalDurationMs,
    );

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(completeTimer);
      document.documentElement.classList.remove("intro-active");
    };
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          role="status"
          aria-label={label}
          className="botx-intro"
          exit={{ opacity: 0 }}
          transition={{
            duration: shouldReduceMotion
              ? INTRO_ANIMATION.reducedExitDuration
              : INTRO_ANIMATION.exitDuration,
            ease: "linear",
          }}
        >
          <div className="botx-intro__content">
            <div className="botx-intro__logo" aria-hidden="true">
              {shouldReduceMotion ? (
                <div className="botx-intro__logo-layer">
                  <LogoArtwork />
                </div>
              ) : (
                <>
                  <motion.div
                    className="botx-intro__logo-layer botx-intro__wordmark"
                    initial={{ clipPath: "inset(10% 92% 23% 8%)" }}
                    animate={{ clipPath: "inset(10% 10% 23% 8%)" }}
                    transition={{
                      delay: INTRO_ANIMATION.wordmarkDelay,
                      duration: INTRO_ANIMATION.wordmarkDuration,
                      ease: "linear",
                    }}
                  >
                    <LogoArtwork />
                  </motion.div>

                  <motion.span
                    className="botx-intro__caret botx-intro__caret--wordmark"
                    initial={{ left: "8%", opacity: 0 }}
                    animate={{ left: "90%", opacity: [0, 1, 1, 0] }}
                    transition={{
                      left: {
                        delay: INTRO_ANIMATION.wordmarkDelay,
                        duration: INTRO_ANIMATION.wordmarkDuration,
                        ease: "linear",
                      },
                      opacity: {
                        delay: INTRO_ANIMATION.wordmarkDelay,
                        duration: INTRO_ANIMATION.wordmarkDuration,
                        ease: "linear",
                        times: [0, 0.03, 0.54, 1],
                      },
                    }}
                  />

                  <motion.div
                    className="botx-intro__logo-layer botx-intro__slogan"
                    initial={{ clipPath: "inset(78% 90% 3% 10%)" }}
                    animate={{ clipPath: "inset(78% 10% 3% 10%)" }}
                    transition={{
                      delay: INTRO_ANIMATION.sloganDelay,
                      duration: INTRO_ANIMATION.sloganDuration,
                      ease: "linear",
                    }}
                  >
                    <LogoArtwork />
                  </motion.div>

                  <motion.span
                    className="botx-intro__caret botx-intro__caret--slogan"
                    initial={{ left: "10%", opacity: 0 }}
                    animate={{ left: "90%", opacity: [0, 1, 1, 0] }}
                    transition={{
                      left: {
                        delay: INTRO_ANIMATION.sloganDelay,
                        duration: INTRO_ANIMATION.sloganDuration,
                        ease: "linear",
                      },
                      opacity: {
                        delay: INTRO_ANIMATION.sloganDelay,
                        duration: INTRO_ANIMATION.sloganDuration,
                        ease: "linear",
                        times: [0, 0.05, 0.9, 1],
                      },
                    }}
                  />
                </>
              )}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function LogoArtwork() {
  return (
    <Image
      src="/botx-logo.svg"
      alt=""
      fill
      sizes="(max-width: 639px) 56vw, 360px"
      loading="eager"
      unoptimized
      className="object-contain"
    />
  );
}
