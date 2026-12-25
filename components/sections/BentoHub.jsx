"use client";

import { motion } from "framer-motion";
import { Moon } from "lucide-react";
import { editorialFadeAt, editorialViewport, staticFade } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { useMotionActive } from "@/lib/useMotionActive";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import GoldButton from "@/components/ui/GoldButton";
import Reveal from "@/components/ui/Reveal";
import TextVeil from "@/components/ui/TextVeil";
import Conviction from "@/components/sections/Conviction";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Parallax from "@/components/ui/Parallax";

const SECTION_TITLE_CLASS = "type-h2 type-stack-title title-display text-balance";
const SECTION_SUBTITLE_CLASS = "type-lede type-measure type-stack-copy text-pretty";

function HubSectionHeader({ eyebrow, title, subtitle, className = "" }) {
  return (
    <header className={`text-left ${className}`.trim()}>
      <SectionEyebrow>{eyebrow}</SectionEyebrow>
      {title ? (
        <Parallax distance={12}>
          <h2 className={SECTION_TITLE_CLASS}>{title}</h2>
        </Parallax>
      ) : null}
      {subtitle ? (
        <ScrollReveal
          as="h3"
          className={SECTION_SUBTITLE_CLASS}
          highlightColor="#C8A951"
          mode="auto"
        >
          {subtitle}
        </ScrollReveal>
      ) : null}
    </header>
  );
}

/** Compact invitation: title, 3 points, single Rejoindre CTA → /postuler */
export function Invitation() {
  const { t } = useLang();
  const heading = t.hub.sectionHeadings.selection;
  const { disableMotion, motionKey } = useMotionActive();
  const fadeAt = (delay) => (disableMotion ? staticFade : editorialFadeAt(delay));

  return (
    <section className="section-breath-alt section-rule relative">
      <div className="section-breath-content relative z-10 py-16 md:py-24">
        <Reveal>
          <TextVeil tone="deep" size="title">
            <HubSectionHeader
              eyebrow={t.hub.sections.selection}
              title={heading.title}
              subtitle={heading.subtitle}
            />
          </TextVeil>
        </Reveal>

        <motion.div
          key={`selection-columns-${motionKey}`}
          variants={{ hidden: {}, show: {} }}
          initial="hidden"
          whileInView="show"
          viewport={editorialViewport}
          className="mt-10 max-w-2xl md:mt-12"
        >
          <TextVeil tone="deep" size="block" className="min-w-0 w-full max-w-full">
            <ul className="mt-2 list-none p-0">
              {t.selection.points.map((label, i) => (
                <motion.li
                  key={label}
                  variants={fadeAt(0.08 + i * 0.04)}
                  className="flex min-w-0 max-w-full items-center gap-3 border-b border-gold/[0.12] py-5"
                >
                  <Moon
                    className="size-4 shrink-0 text-gold"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="interactive-gold min-w-0 break-words font-body text-[11px] font-medium uppercase leading-snug tracking-[0.25em] text-cream/85">
                    {label}
                  </span>
                </motion.li>
              ))}
            </ul>
          </TextVeil>
        </motion.div>

        <Reveal className="mt-10 md:mt-12">
          <GoldButton className="px-6 sm:px-10">{t.selection.cta} →</GoldButton>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * Home body helper kept for imports that still expect BentoHub.
 * Preferred home order is composed in HomeView:
 * Conviction → 99 Noms → Invitation.
 */
export default function BentoHub() {
  return (
    <div className="relative w-full max-w-full overflow-x-clip">
      <Reveal>
        <Conviction />
      </Reveal>
      <Reveal>
        <Invitation />
      </Reveal>
    </div>
  );
}
