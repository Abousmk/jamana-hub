"use client";

import { useMotionValue, useReducedMotion, useScroll, useSpring } from "framer-motion";

/**
 * Scroll progress of an element (0 to 1), eased so motion never snaps.
 * With reduced motion it stays fixed at `rest`.
 */
export function useSlowScroll(target, offset, rest = 0) {
  const reduced = useReducedMotion();
  const still = useMotionValue(rest);
  const { scrollYProgress } = useScroll({ target, offset });
  const eased = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 32,
    restDelta: 0.0005,
  });
  return reduced ? still : eased;
}
