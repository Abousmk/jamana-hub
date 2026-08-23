"use client";

import { motion } from "framer-motion";
import {
  editorialFadeUp,
  editorialViewport,
  manifestoStagger,
  staticFade,
} from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { useMotionActive } from "@/lib/useMotionActive";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import TextVeil from "@/components/ui/TextVeil";

export default function ManifestoList() {
  const { t } = useLang();
  const { disableMotion, motionKey } = useMotionActive();
  const { eyebrow, title, items } = t.hub.manifestoList;
  const variants = disableMotion ? staticFade : editorialFadeUp;
  const listVariants = disableMotion ? staticFade : manifestoStagger;

  return (
    <section className="section-breath">
      <div className="section-breath-content py-28 md:py-40">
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
                    <span className="sr-only">{item.number} — </span>
                    {item.title}
                  </h4>
                  <p className="type-body type-measure type-justify type-stack-copy">
                    {item.body}
                  </p>
                </div>
              </TextVeil>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
