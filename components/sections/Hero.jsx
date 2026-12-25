"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useTransform } from "framer-motion";
import Star from "@/components/ui/Star";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";
import { useSlowScroll } from "@/lib/useSlowScroll";

/**
 * One star split by depth. The text scrolls at full speed; each layer is held
 * back by `lag` (in screen heights), so the outer rings leave last.
 */
const LAYERS = [
  { from: 0, rings: 1, lag: 0.55, opacity: 0.22 },
  { from: 1, rings: 2, lag: 0.38, opacity: 0.5 },
  { from: 3, rings: 3, lag: 0.2, opacity: 0.8 },
];

function StarLayer({ from, rings, lag, opacity, progress }) {
  const y = useTransform(progress, (p) => `${p * lag * 100}vh`);

  return (
    <motion.div className="absolute inset-0" style={{ y, opacity }}>
      <div className="turn-slow h-full">
        <Star from={from} rings={rings} progress={progress} shear={16} draw />
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const { t, lang } = useLang();
  const ref = useRef(null);
  const progress = useSlowScroll(ref, ["start start", "end start"]);

  return (
    <section ref={ref} className="hero">
      <div className="hero-sky" aria-hidden="true">
        <div className="hero-star">
          {LAYERS.map((layer) => (
            <StarLayer key={layer.from} progress={progress} {...layer} />
          ))}
        </div>
      </div>

      <div className="shell relative">
        <h1 className="title-hero">
          {t.hero.titleLines.map((line, i) => (
            <span key={line} className="rise-line block" style={{ "--i": i }}>
              {line}{" "}
            </span>
          ))}
        </h1>
        <p className="lede rise-line mt-6 max-w-[34ch] md:mt-8" style={{ "--i": 4 }}>
          {t.hero.subtitle}
        </p>
        <div className="rise-line mt-9 md:mt-11" style={{ "--i": 5 }}>
          <Link href={withLocale("/postuler", lang)} className="btn">
            {t.hero.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
