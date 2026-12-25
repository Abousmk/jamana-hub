"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { editorialFadeUp, editorialStagger, editorialViewport, staticFade } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";
import { useMotionActive } from "@/lib/useMotionActive";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import Reveal from "@/components/ui/Reveal";
import TextVeil from "@/components/ui/TextVeil";
import CircularText from "@/components/ui/CircularText";
import NamesCatalog from "@/components/sections/NamesCatalog";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Parallax from "@/components/ui/Parallax";

const DESKTOP_MQ = "(min-width: 768px)";

export default function Noms99() {
  const { t, lang } = useLang();
  const { disableMotion, motionKey } = useMotionActive();
  const fade = disableMotion ? staticFade : editorialFadeUp;
  const list = disableMotion ? staticFade : editorialStagger;
  const n = t.noms99;
  const [sealSize, setSealSize] = useState(140);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MQ);
    const sync = () => setSealSize(mq.matches ? 200 : 140);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <Reveal>
      <section className="section-breath section-rule relative w-full max-w-full overflow-x-clip">
        <div className="section-breath-content py-16 md:py-24">
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
            <Reveal className="min-w-0 flex-1">
              <TextVeil tone="abyss" size="title">
                <SectionEyebrow>{n.eyebrow}</SectionEyebrow>
                <Parallax distance={12}>
                  <h2 className="type-h2 type-stack-title title-display text-balance">
                    {n.title}
                  </h2>
                </Parallax>
              </TextVeil>
            </Reveal>

            <CircularText
              text={n.circularText}
              size={sealSize}
              spinDuration={50}
              fontSize={sealSize >= 200 ? 11 : 9}
              className="mx-auto md:mx-0"
            />
          </div>

          <motion.div
            key={motionKey}
            variants={list}
            initial="hidden"
            whileInView="show"
            viewport={editorialViewport}
            className="mt-8 max-w-[70ch] md:mt-10"
          >
            <TextVeil tone="abyss" size="block">
              <motion.div variants={fade}>
                <ScrollReveal
                  className="type-lede type-measure text-pretty"
                  highlightColor="#C8A951"
                  mode="auto"
                >
                  {n.body}
                </ScrollReveal>
              </motion.div>
              <motion.p
                variants={fade}
                className="type-small mt-4 uppercase tracking-[0.25em]"
              >
                {n.schedule}
              </motion.p>
            </TextVeil>

            <motion.div
              variants={fade}
              className="mt-8 flex flex-wrap items-center gap-3 md:mt-10"
            >
              <Link
                href={withLocale("/guide", lang)}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/40 bg-transparent px-6 py-3 font-util text-[0.75rem] uppercase tracking-[0.14em] text-cream/90 transition-[background-color,color,border-color] duration-300 hover:border-gold hover:bg-gold hover:text-green-abyss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
              >
                {n.ctaGuide}
              </Link>
              <Link
                href={withLocale("/media", lang)}
                className="inline-flex min-h-11 items-center justify-center px-2 py-3 font-util text-[0.75rem] uppercase tracking-[0.14em] text-gold transition-opacity duration-300 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
              >
                {n.ctaMedia} →
              </Link>
            </motion.div>
          </motion.div>

          <div className="mt-14 md:mt-16">
            <NamesCatalog variant="home" />
          </div>
        </div>
      </section>
    </Reveal>
  );
}
