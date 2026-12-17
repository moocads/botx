"use client";

import { useEffect } from "react";
import { motion, useAnimate, useInView, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { EASE_OUT, SCROLL_REVEAL, TWO_COLUMN_OFFSET_X } from "@/lib/motion";

type Direction = "up" | "left" | "right";

interface RevealProps extends HTMLMotionProps<"div"> {
  direction?: Direction;
  delay?: number;
}

const OFFSETS: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: SCROLL_REVEAL.offsetY },
  left: { x: -TWO_COLUMN_OFFSET_X, y: 0 },
  right: { x: TWO_COLUMN_OFFSET_X, y: 0 },
};

export function Reveal({ direction = "up", delay = 0, children, ...props }: RevealProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const isInView = useInView(scope, { once: SCROLL_REVEAL.once, amount: SCROLL_REVEAL.viewportAmount });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !isInView || !scope.current) return;
    const { x, y } = OFFSETS[direction];
    const animation = animate(
      scope.current,
      { opacity: [0, 1], x: [x, 0], y: [y, 0] },
      { duration: SCROLL_REVEAL.duration, ease: EASE_OUT, delay },
    );
    return () => animation.complete();
  }, [animate, delay, direction, isInView, reduceMotion, scope]);

  return <motion.div {...props} ref={scope}>{children}</motion.div>;
}
