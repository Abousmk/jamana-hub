"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { useParallaxEnabled, useParallaxY } from "@/lib/useParallax";

export default function SectionEyebrow({
  children,
  className = "",
  align = "start",
}) {
  const centered = align === "center";
  const ref = useRef(null);
  const enabled = useParallaxEnabled();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useParallaxY(scrollYProgress, 8);

  return (
    <motion.p
      ref={ref}
      style={enabled ? { y } : undefined}
      className={`type-eyebrow max-w-full min-w-0 flex-wrap items-center gap-x-4 gap-y-2 ${
        centered
          ? "mx-auto flex w-fit justify-center"
          : "inline-flex"
      } ${enabled ? "will-change-transform" : ""} ${className}`}
    >
      <span
        aria-hidden="true"
        className="inline-block h-px w-8 shrink-0 bg-gold/85 sm:w-[50px]"
      />
      <span className="min-w-0">{children}</span>
    </motion.p>
  );
}
