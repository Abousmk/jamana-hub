"use client";

import { useEffect, useState } from "react";
import { useMotionValue, useTransform } from "framer-motion";
import { useMotionActive } from "@/lib/useMotionActive";

const DESKTOP_MQ = "(min-width: 768px)";

function useDesktopMq() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MQ);
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return isDesktop;
}

/**
 * Subtle scroll-linked y shift. Transform only, capped, disabled on
 * mobile and prefers-reduced-motion.
 * @param {import("framer-motion").MotionValue<number>} progress 0–1
 * @param {number} distancePx max travel (8–24)
 */
export function useParallaxY(progress, distancePx = 14) {
  const { motionActive } = useMotionActive();
  const isDesktop = useDesktopMq();
  const cap = Math.min(24, Math.max(8, distancePx));
  const enabled = motionActive && isDesktop;
  const staticY = useMotionValue(0);
  const y = useTransform(progress, [0, 1], enabled ? [cap, -cap] : [0, 0]);
  return enabled ? y : staticY;
}

export function useParallaxEnabled() {
  const { motionActive } = useMotionActive();
  const isDesktop = useDesktopMq();
  return motionActive && isDesktop;
}
