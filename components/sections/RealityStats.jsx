"use client";

import { motion } from "framer-motion";
import {
  editorialFadeUp,
  editorialViewport,
  statsStagger,
  staticFade,
} from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { useMotionActive } from "@/lib/useMotionActive";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import TextVeil from "@/components/ui/TextVeil";

export default function RealityStats() {
  const { t } = useLang();
  const { disableMotion, motionKey } = useMotionActive();
  const { eyebrow, title, source, closing, items } = t.stats;
  const variants = disableMotion ? staticFade : editorialFadeUp;
  const listVariants = disableMotion ? staticFade : statsStagger;

  return (
    <section className="section-breath-alt section-rule">
      <div className="section-breath-content py-24 md:py-28">
        <motion.header
          key={`reality-head-${motionKey}`}
          variants={variants}
          initial="hidden"
          whileInView="show"
          viewport={editorialViewport}
          className="text-left"
        >
          <TextVeil tone="deep" size="title">
            <SectionEyebrow>{eyebrow}</SectionEyebrow>
            <h2 className="type-h2 type-stack-title title-display text-balance">
              {title}
            </h2>
            {source ? (
              <p className="type-small type-measure type-stack-copy">
                {source}
              </p>
            ) : null}
          </TextVeil>
        </motion.header>

        <motion.div
          key={`reality-grid-${motionKey}`}
          variants={listVariants}
          initial="hidden"
          whileInView="show"
          viewport={editorialViewport}
          className="mt-10 grid min-w-0 grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-12 md:gap-y-14 lg:grid-cols-3"
        >
          {items.map((stat) => (
            <motion.div
              key={`${stat.number}-${stat.label}`}
              variants={variants}
              className="min-w-0 max-w-full"
            >
              <TextVeil tone="deep" size="block">
                <p className="font-display text-[clamp(2.5rem,7vw,3.75rem)] font-normal leading-none tracking-tight text-gold-light">
                  {stat.number}
                </p>
                <p className="type-body type-stack-copy">
                  {stat.label}
                </p>
              </TextVeil>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          key={`reality-close-${motionKey}`}
          variants={variants}
          initial="hidden"
          whileInView="show"
          viewport={editorialViewport}
          className="mt-14 md:mt-16"
        >
          <TextVeil
            tone="deep"
            size="title"
            center
            className="mx-auto max-w-[40rem]"
          >
            <p className="text-center font-display text-[clamp(1.125rem,2.8vw,1.5rem)] italic leading-snug text-cream">
              {closing}
            </p>
          </TextVeil>
        </motion.div>
      </div>
    </section>
  );
}
