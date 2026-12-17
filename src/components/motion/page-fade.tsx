"use client";

import { useEffect } from "react";
import { useAnimate, useReducedMotion } from "motion/react";
import { PAGE_FADE } from "@/lib/motion";

export function PageFade({ children }: { children: React.ReactNode }) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !scope.current) return;
    const animation = animate(scope.current, { opacity: [0, 1] }, PAGE_FADE);
    return () => animation.complete();
  }, [animate, reduceMotion, scope]);

  return <div ref={scope} className="flex flex-1 flex-col">{children}</div>;
}
