"use client";

import { motion } from "framer-motion";
import {
  EDITORIAL_DURATION,
  EDITORIAL_EASE,
  editorialFadeUp,
  editorialViewport,
  staticFade,
} from "@/lib/motion";
import { useMotionActive } from "@/lib/useMotionActive";

export default function Reveal({ children, className = "", delay = 0, ...props }) {
  const { disableMotion, motionKey } = useMotionActive();

  return (
    <motion.div
      key={motionKey}
      variants={disableMotion ? staticFade : editorialFadeUp}
      initial="hidden"
      whileInView="show"
      viewport={editorialViewport}
      transition={
        disableMotion
          ? { duration: 0, delay: 0 }
          : delay
            ? { duration: EDITORIAL_DURATION, ease: EDITORIAL_EASE, delay }
            : undefined
      }
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
