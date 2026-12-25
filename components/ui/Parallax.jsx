"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { useParallaxEnabled, useParallaxY } from "@/lib/useParallax";

/**
 * Local scroll parallax wrapper. Caps y travel and skips motion on
 * mobile / reduced-motion. Transform only.
 */
export default function Parallax({
  children,
  distance = 12,
  className = "",
}) {
  const ref = useRef(null);
  const enabled = useParallaxEnabled();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useParallaxY(scrollYProgress, distance);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={enabled ? { y } : undefined}
        className={enabled ? "will-change-transform" : undefined}
      >
        {children}
      </motion.div>
    </div>
  );
}
