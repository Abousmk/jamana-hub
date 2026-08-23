"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EDITORIAL_DURATION, EDITORIAL_EASE, fadeUp } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import MediaContactForm from "@/components/sections/MediaContactForm";
import { ACTIVE_SOCIAL_LINKS } from "@/lib/social";

const staticFade = {
  hidden: { opacity: 1, y: 0 },
  show: { opacity: 1, y: 0 },
};

export default function MediaView() {
  const { t } = useLang();
  const reducedMotion = useReducedMotion();
  const m = t.mediaPage;
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

  return (
    <>
      <Navbar />
      <main className="section-solid relative min-h-screen max-w-full overflow-x-clip">
        <motion.div
          variants={reducedMotion ? staticFade : fadeUp}
          initial="hidden"
          animate="show"
          transition={reducedMotion ? { duration: 0, delay: 0 } : { duration: EDITORIAL_DURATION, ease: EDITORIAL_EASE }}
          className="section-breath-content pt-24 pb-16 md:pt-28 md:pb-20"
        >
          <SectionEyebrow>{m.eyebrow}</SectionEyebrow>

          <h1 className="type-h2 type-stack-title title-display text-balance">
            {m.title}
          </h1>

          <p className="type-lede type-measure type-stack-copy">
            {m.intro}
          </p>

          <p className="type-small type-measure type-stack-copy">
            {m.episodesNote}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {ACTIVE_SOCIAL_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-green-line px-6 py-3 font-util text-[0.9375rem] font-semibold uppercase tracking-[0.14em] text-cream/80 transition-[transform,opacity,border-color] duration-300 hover:border-gold hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
              >
                {label}
              </a>
            ))}
            {contactEmail ? (
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex items-center justify-center rounded-full border border-green-line px-6 py-3 font-util text-[0.9375rem] font-semibold uppercase tracking-[0.14em] text-cream/80 transition-[transform,opacity,border-color] duration-300 hover:border-gold hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
              >
                {m.email}
              </a>
            ) : null}
          </div>

          <MediaContactForm />
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
