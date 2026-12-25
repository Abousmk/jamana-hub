"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { EDITORIAL_DURATION, EDITORIAL_EASE, fadeUp } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";
import { getLiveSeries } from "@/lib/mediaSeries";
import { INSTAGRAM_URL } from "@/lib/guide";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import MediaContactForm from "@/components/sections/MediaContactForm";
import NamesCatalog from "@/components/sections/NamesCatalog";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Parallax from "@/components/ui/Parallax";

const staticFade = {
  hidden: { opacity: 1, y: 0 },
  show: { opacity: 1, y: 0 },
};

export default function MediaView() {
  const { t, lang } = useLang();
  const reducedMotion = useReducedMotion();
  const m = t.mediaPage;
  const seriesCopy = m.series?.noms99 ?? {
    label: m.title,
    blurb: m.intro,
  };
  const liveSeries = getLiveSeries();

  return (
    <>
      <Navbar />
      <main className="section-breath relative min-h-screen max-w-full overflow-x-clip">
        <motion.div
          variants={reducedMotion ? staticFade : fadeUp}
          initial="hidden"
          animate="show"
          transition={
            reducedMotion
              ? { duration: 0, delay: 0 }
              : { duration: EDITORIAL_DURATION, ease: EDITORIAL_EASE }
          }
          className="section-breath-content relative z-10 pt-24 pb-16 md:pt-28 md:pb-20"
        >
          <SectionEyebrow>{m.eyebrow}</SectionEyebrow>

          <Parallax distance={12}>
            <h1 className="type-h2 type-stack-title title-display text-balance">
              {m.title}
            </h1>
          </Parallax>

          <ScrollReveal
            className="type-lede type-measure type-stack-copy"
            highlightColor="#C8A951"
            mode="auto"
          >
            {m.intro}
          </ScrollReveal>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-gold/40 bg-transparent px-6 py-3 font-util text-[0.9375rem] font-semibold uppercase tracking-[0.14em] text-cream/90 transition-[transform,opacity,border-color,background-color,color] duration-300 hover:border-gold hover:bg-gold hover:text-green-abyss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
            >
              {m.instagram}
            </a>
            <Link
              href={withLocale("/guide", lang)}
              className="inline-flex items-center justify-center px-2 py-3 font-util text-[0.9375rem] font-semibold uppercase tracking-[0.14em] text-gold transition-opacity duration-300 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
            >
              {t.noms99.ctaGuide} →
            </Link>
          </div>

          {liveSeries.map((series) => (
            <section
              key={series.id}
              id={`series-${series.id}`}
              className="mt-14 border-t border-gold/15 pt-10 md:mt-16 md:pt-12"
              aria-labelledby={`series-title-${series.id}`}
            >
              <p className="font-util text-[0.7rem] uppercase tracking-[0.22em] text-gold">
                {m.seriesEyebrow}
              </p>
              <h2
                id={`series-title-${series.id}`}
                className="mt-3 font-display text-[clamp(1.5rem,3vw,2rem)] text-cream"
              >
                {seriesCopy.label}
              </h2>
              <ScrollReveal
                className="type-body type-measure mt-3 text-cream/75"
                highlightColor="#C8A951"
                mode="auto"
              >
                {seriesCopy.blurb}
              </ScrollReveal>
              <p className="type-small type-measure mt-3 text-cream/50">
                {m.episodesNote}
              </p>

              <div className="mt-10 md:mt-12">
                <NamesCatalog variant="media" />
              </div>
            </section>
          ))}

          {/* Slot for future named series / video styles */}
          <div
            className="mt-10 hidden"
            data-media-series-slot="upcoming"
            aria-hidden="true"
          />

          <MediaContactForm />
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
