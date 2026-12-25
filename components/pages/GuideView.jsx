"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { EDITORIAL_DURATION, EDITORIAL_EASE, fadeUp } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";
import { GUIDE_PDF_URL, INSTAGRAM_URL } from "@/lib/guide";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import TextVeil from "@/components/ui/TextVeil";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Parallax from "@/components/ui/Parallax";

const staticFade = {
  hidden: { opacity: 1, y: 0 },
  show: { opacity: 1, y: 0 },
};

export default function GuideView() {
  const { t, lang } = useLang();
  const reducedMotion = useReducedMotion();
  const g = t.guidePage;
  const showDownload = typeof GUIDE_PDF_URL === "string" && GUIDE_PDF_URL.length > 0;

  return (
    <>
      <Navbar />
      <main className="section-solid relative min-h-screen max-w-full overflow-x-clip">
        <motion.div
          variants={reducedMotion ? staticFade : fadeUp}
          initial="hidden"
          animate="show"
          transition={
            reducedMotion
              ? { duration: 0, delay: 0 }
              : { duration: EDITORIAL_DURATION, ease: EDITORIAL_EASE }
          }
          className="section-breath-content pt-24 pb-16 md:pt-28 md:pb-20"
        >
          <TextVeil tone="abyss" size="title">
            <SectionEyebrow>{g.eyebrow}</SectionEyebrow>
            <Parallax distance={12}>
              <h1 className="type-h2 type-stack-title title-display text-balance">
                {g.title}
              </h1>
            </Parallax>
          </TextVeil>

          <TextVeil tone="abyss" size="block" className="mt-6 max-w-[70ch]">
            <ScrollReveal
              className="type-lede type-measure type-stack-copy text-pretty"
              highlightColor="#C8A951"
              mode="auto"
            >
              {g.intro}
            </ScrollReveal>
          </TextVeil>

          <div className="mt-10 max-w-3xl md:mt-12">
            <h2 className="font-display text-[clamp(1.35rem,2.5vw,1.75rem)] leading-tight text-cream">
              {g.howTitle}
            </h2>
            <ol className="mt-6 list-none space-y-4 p-0 md:space-y-5">
              {g.howSteps.map((step, i) => (
                <li
                  key={step}
                  className="flex gap-4 border-b border-gold/15 pb-4 last:border-b-0"
                >
                  <span className="shrink-0 font-util text-[0.7rem] uppercase tracking-[0.2em] text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <ScrollReveal
                    className="interactive-gold font-body text-base leading-relaxed text-cream/85 md:text-[1.05rem]"
                    highlightColor="#C8A951"
                    mode="enter"
                  >
                    {step}
                  </ScrollReveal>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 max-w-3xl md:mt-12">
            <p className="font-util text-[0.7rem] uppercase tracking-[0.2em] text-gold">
              {g.downloadEyebrow}
            </p>
            {showDownload ? (
              <>
                <p className="mt-3 type-body text-cream/80">{g.downloadHint}</p>
                <a
                  href={GUIDE_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full border border-gold/40 bg-transparent px-6 py-3 font-util text-[0.75rem] uppercase tracking-[0.14em] text-cream/90 transition-[background-color,color,border-color] duration-300 hover:border-gold hover:bg-gold hover:text-green-abyss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
                >
                  {g.download}
                </a>
              </>
            ) : (
              <>
                <p className="mt-3 type-body text-cream/80">{g.note}</p>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full border border-green-line px-6 py-3 font-util text-[0.75rem] uppercase tracking-[0.14em] text-cream/80 transition-[border-color,color] duration-300 hover:border-gold hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
                >
                  {g.instagram}
                </a>
              </>
            )}
          </div>

          <Link
            href={withLocale("/", lang)}
            className="mt-12 inline-block font-util text-[0.9375rem] uppercase tracking-[0.14em] text-gold transition-opacity duration-300 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
          >
            ← {t.postuler.back}
          </Link>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
