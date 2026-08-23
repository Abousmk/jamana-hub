"use client";

import { motion } from "framer-motion";
import { editorialFadeUp, editorialStagger, editorialViewport, staticFade } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { useMotionActive } from "@/lib/useMotionActive";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import GoldButton from "@/components/ui/GoldButton";

export default function Testimonials() {
  const { t } = useLang();
  const { disableMotion, motionKey } = useMotionActive();
  const fade = disableMotion ? staticFade : editorialFadeUp;
  const list = disableMotion ? staticFade : editorialStagger;

  return (
    <section className="section-solid relative w-full max-w-full overflow-x-clip">
      <div className="section-solid-content">
        <motion.div
          key={motionKey}
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={editorialViewport}
          className="mx-auto flex w-full max-w-full flex-col items-center text-center"
        >
          <motion.div variants={fade}>
            <SectionEyebrow align="center">{t.testimonials.eyebrow}</SectionEyebrow>
          </motion.div>

          <motion.h2
            variants={fade}
            className="type-h2 type-stack-title title-display text-balance"
          >
            {t.testimonials.title}
          </motion.h2>

          <motion.div
            variants={fade}
            className="relative mt-8 w-full max-w-[70ch] md:mt-10"
          >
            <span
              className="pointer-events-none absolute -top-2 left-0 font-display text-[5rem] leading-none text-gold/15 md:text-[6rem]"
              aria-hidden="true"
            >
              &ldquo;
            </span>

            <div className="relative rounded-sm border border-gold/15 bg-green-deep/40 px-6 py-8 backdrop-blur-[2px] md:px-10 md:py-9">
              <p className="type-body text-pretty">
                {t.testimonials.message}
              </p>

              <div
                className="mt-7 flex items-center justify-center gap-3"
                aria-hidden="true"
              >
                <span className="h-px w-8 bg-gold/30" />
                <span className="h-1 w-1 rotate-45 bg-gold/50" />
                <span className="h-px w-8 bg-gold/30" />
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fade}
            className="mt-8 w-full max-w-[70ch]"
          >
            <p className="type-body">
              {t.testimonials.hint}
            </p>
            <div className="mt-4 flex justify-center">
              <GoldButton tally className="!px-6 !py-2.5">
                {t.testimonials.cta}
              </GoldButton>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
