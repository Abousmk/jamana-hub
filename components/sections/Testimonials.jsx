"use client";

import { motion } from "framer-motion";
import { editorialFadeUp, editorialStagger, editorialViewport, staticFade } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { useMotionActive } from "@/lib/useMotionActive";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

export default function Testimonials() {
  const { t } = useLang();
  const { disableMotion, motionKey } = useMotionActive();
  const fade = disableMotion ? staticFade : editorialFadeUp;
  const list = disableMotion ? staticFade : editorialStagger;
  const items = Array.isArray(t.testimonials.items) ? t.testimonials.items : [];

  if (items.length === 0) return null;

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

          <div className="mt-8 flex w-full max-w-[70ch] flex-col gap-6 md:mt-10">
            {items.map((item) => (
              <motion.blockquote
                key={item.quote}
                variants={fade}
                className="relative rounded-sm border border-gold/15 bg-green-deep/40 px-6 py-8 text-left backdrop-blur-[2px] md:px-10 md:py-9"
              >
                <p className="type-body text-pretty">&quot;{item.quote}&quot;</p>
                <footer className="type-small mt-6 uppercase tracking-[0.14em]">
                  {item.name}
                  {item.detail ? ` — ${item.detail}` : null}
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
