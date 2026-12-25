"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import WeavePattern from "@/components/ui/WeavePattern";
import { useMotionActive } from "@/lib/useMotionActive";

const DESKTOP_MQ = "(min-width: 768px)";

export default function GlobalBackground() {
  const { motionActive } = useMotionActive();
  const [isDesktop, setIsDesktop] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MQ);
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const enabled = motionActive && isDesktop;
  const y = useTransform(scrollY, (value) =>
    Math.max(-20, Math.min(20, -value * 0.035)),
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-clip"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-green-abyss" />
      <motion.div
        className={`absolute inset-[-24px] ${enabled ? "will-change-transform" : ""}`}
        style={enabled ? { y } : undefined}
      >
        <WeavePattern opacity={0.07} mobileMaxOpacity={0.06} />
      </motion.div>
    </div>
  );
}
