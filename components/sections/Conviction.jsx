"use client";

import { motion } from "framer-motion";
import {
  editorialFadeUp,
  editorialViewport,
  manifestoStagger,
  statsStagger,
  staticFade,
} from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { useMotionActive } from "@/lib/useMotionActive";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import TextVeil from "@/components/ui/TextVeil";
import ScrollReveal from "@/components/ui/ScrollReveal";
import AtmosphereBackdrop from "@/components/ui/AtmosphereBackdrop";

const COMPACT_NUMBERS = new Set(["421 000+", "421,000+", "30 ans", "30 years", "2×"]);

/** Single homepage Conviction block: manifesto + 3 stats + Rezo line. */
export default function Conviction() {
  const { t } = useLang();
  const { disableMotion, motionKey } = useMotionActive();
  const { eyebrow, title, items } = t.hub.manifestoList;
  const { source, items: statsItems } = t.stats;
  const variants = disableMotion ? staticFade : editorialFadeUp;
  const listVariants = disableMotion ? staticFade : manifestoStagger;
  const statsList = disableMotion ? staticFade : statsStagger;
  const visibleStats = statsItems.filter((stat) => COMPACT_NUMBERS.has(stat.number));
  const rezo = t.hub.ecosystem.pillars.find((p) => p.id === "rezo");

  return (
    <section className="section-breath section-rule relative">
      <AtmosphereBackdrop
        src="/images/hagia-sophia-rays.webp"
        position="50% 22%"
        opacity={0.92}
        veil="soft"
      />
      <div className="section-breath-content relative z-10 py-16 md:py-24">
        <motion.header
          key={`manifesto-head-${motionKey}`}
          variants={variants}
          initial="hidden"
          whileInView="show"
          viewport={editorialViewport}
          className="text-left"
        >
          <TextVeil tone="abyss" size="title">
            <SectionEyebrow>{eyebrow}</SectionEyebrow>
            <h2 className="type-h2 type-stack-title title-display text-balance">
              {title}
            </h2>
          </TextVeil>
        </motion.header>

        <motion.ol
          key={`manifesto-list-${motionKey}`}
          variants={listVariants}
          initial="hidden"
          whileInView="show"
          viewport={editorialViewport}
          className="mt-10 list-none p-0 md:mt-12"
        >
          {items.map((item) => (
            <motion.li
              key={item.number}
              variants={variants}
              className="border-t border-gold/[0.12] last:border-b"
            >
              <TextVeil
                tone="abyss"
                size="row"
                className="grid grid-cols-1 items-start gap-4 py-[2.25rem] md:grid-cols-[auto_1fr] md:gap-10 md:py-10 lg:gap-14"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-[clamp(3rem,6vw,5rem)] leading-none text-gold/35"
                >
                  {item.number}
                </span>
                <div className="min-w-0">
                  <h4 className="font-display text-[clamp(1.6rem,3vw,2rem)] leading-tight text-cream">
                    <span className="sr-only">{item.number} - </span>
                    {item.title}
                  </h4>
                  {item.number === "02" ? (
                    <ScrollReveal
                      className="type-body type-measure type-justify type-stack-copy"
                      highlightColor="#C8A951"
                      baseOpacity={0.15}
                      enableBlur
                      blurStrength={3}
                      mode="auto"
                    >
                      {item.body}
                    </ScrollReveal>
                  ) : (
                    <p className="type-body type-measure type-justify type-stack-copy">
                      {item.body}
                    </p>
                  )}
                </div>
              </TextVeil>
            </motion.li>
          ))}
        </motion.ol>

        <motion.div
          key={`reality-grid-${motionKey}`}
          variants={statsList}
          initial="hidden"
          whileInView="show"
          viewport={editorialViewport}
          className="mt-12 grid min-w-0 grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-3"
        >
          {visibleStats.map((stat) => (
            <motion.div
              key={`${stat.number}-${stat.label}`}
              variants={variants}
              className="min-w-0 max-w-full"
            >
              <TextVeil tone="deep" size="block">
                <p className="font-display text-[clamp(2.5rem,7vw,3.75rem)] font-normal leading-none tracking-tight text-gold-light">
                  {stat.number}
                </p>
                <p className="type-body type-stack-copy">{stat.label}</p>
              </TextVeil>
            </motion.div>
          ))}
        </motion.div>

        {source ? (
          <p className="type-small type-measure mt-8 text-cream/45">{source}</p>
        ) : null}

        {rezo ? (
          <p className="mt-6 font-util text-[0.7rem] uppercase tracking-[0.18em] text-cream/45">
            {rezo.title}
            <span aria-hidden="true"> · </span>
            {rezo.badge}
          </p>
        ) : null}
      </div>
    </section>
  );
}
