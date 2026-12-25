"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { EDITORIAL_DURATION, EDITORIAL_EASE, fadeUp } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";
import { useMotionActive } from "@/lib/useMotionActive";
import Emblem from "@/components/ui/Emblem";
import HeroBackgroundFallback from "@/components/ui/HeroBackgroundFallback";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import HeroScrollArrow from "@/components/ui/HeroScrollArrow";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Parallax from "@/components/ui/Parallax";

const GLSLHills = dynamic(() => import("@/components/ui/GLSLHills"), { ssr: false });

const GOLD_WORDS = { fr: "foi", en: "faith" };
const DESKTOP_MQ = "(min-width: 769px)";

function isGoldWord(word, lang) {
  const target = GOLD_WORDS[lang];
  if (!target) return false;
  return word.replace(/[.,!?;:…]/g, "").toLowerCase() === target.toLowerCase();
}

function canDeferHeavyFx() {
  if (typeof window === "undefined") return false;
  if (!window.matchMedia(DESKTOP_MQ).matches) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (navigator.connection?.saveData) return false;
  if ((navigator.hardwareConcurrency || 0) < 4) return false;
  return true;
}

const staticFade = {
  hidden: { opacity: 1, y: 0 },
  show: { opacity: 1, y: 0 },
};

function DelayedFade({ delay, children, disableMotion, motionKey, className }) {
  return (
    <motion.div
      key={motionKey}
      variants={disableMotion ? staticFade : fadeUp}
      initial={disableMotion ? "show" : "hidden"}
      animate="show"
      transition={
        disableMotion ? { duration: 0, delay: 0 } : { delay, duration: EDITORIAL_DURATION, ease: EDITORIAL_EASE }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

function HeroTitle({ text, className, delay, disableMotion, motionKey, lang }) {
  const words = text.trim().split(/ +/).filter(Boolean);

  if (disableMotion) {
    return (
      <h1 className={className}>
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className={isGoldWord(word, lang) ? "text-gold" : "text-cream"}>
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </h1>
    );
  }

  return (
    <motion.h1
      key={motionKey}
      variants={fadeUp}
      initial="hidden"
      animate="show"
      transition={{ delay, duration: EDITORIAL_DURATION, ease: EDITORIAL_EASE }}
      className={className}
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className={isGoldWord(word, lang) ? "text-gold" : "text-cream"}>
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </motion.h1>
  );
}

function HeroCoords({ label, value, align = "left" }) {
  return (
    <div
      className={`flex min-w-0 max-w-full flex-col gap-1 ${
        align === "right" ? "items-end text-right" : "items-start text-left"
      }`}
    >
      <span className="type-small uppercase tracking-[0.25em]">
        {label}
      </span>
      <span className="type-small max-w-full break-words uppercase tracking-[0.25em]">
        {value}
      </span>
    </div>
  );
}

export default function Hero() {
  const { t, lang } = useLang();
  const { disableMotion, motionKey, mounted, motionActive } = useMotionActive();
  const [isDesktop, setIsDesktop] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [allowGlsl, setAllowGlsl] = useState(false);

  useEffect(() => {
    if (!mounted) return undefined;

    const mq = window.matchMedia(DESKTOP_MQ);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [mounted]);

  useEffect(() => {
    if (!mounted || !isDesktop || webglFailed || !canDeferHeavyFx()) {
      const t = window.setTimeout(() => setAllowGlsl(false), 0);
      return () => window.clearTimeout(t);
    }

    let cancelled = false;
    let idleId = null;
    let timeoutId = null;

    const enable = () => {
      if (!cancelled) setAllowGlsl(true);
    };

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(enable, { timeout: 2000 });
    } else {
      timeoutId = window.setTimeout(enable, 1200);
    }

    return () => {
      cancelled = true;
      if (idleId != null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId != null) window.clearTimeout(timeoutId);
    };
  }, [mounted, isDesktop, webglFailed]);

  const showGlsl = mounted && isDesktop && !webglFailed && allowGlsl;
  const fallbackAsDesktop = isDesktop && !webglFailed;

  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] w-full max-w-full flex-col overflow-x-clip overflow-y-hidden bg-transparent"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <HeroBackgroundFallback animate={motionActive} isDesktop={fallbackAsDesktop} />
        {showGlsl ? (
          <GLSLHills
            animate={motionActive}
            className="absolute inset-0 z-[2] h-full w-full"
            onUnavailable={() => setWebglFailed(true)}
          />
        ) : null}
      </div>

      <div className="relative z-10 mx-auto flex w-full min-w-0 max-w-3xl flex-1 flex-col items-center justify-center px-page pt-16 text-center">
        <Emblem variant="hero" />

        <DelayedFade delay={0} disableMotion={disableMotion} motionKey={motionKey}>
          <SectionEyebrow className="mt-7">{t.hero.eyebrow}</SectionEyebrow>
        </DelayedFade>

        <Parallax distance={10} className="w-full">
          <HeroTitle
            text={t.hero.title}
            lang={lang}
            delay={0.06}
            disableMotion={disableMotion}
            motionKey={motionKey}
            className="title-display text-balance mt-4 max-w-full font-display text-[clamp(2rem,7vw,4.5rem)] font-normal leading-[1.12] tracking-[-0.02em] drop-shadow-[0_2px_20px_rgba(10,28,21,0.75)]"
          />
        </Parallax>

        <DelayedFade delay={0.12} disableMotion={disableMotion} motionKey={motionKey}>
          <ScrollReveal
            className="type-lede type-measure text-pretty mt-6 max-w-[70ch] text-center"
            highlightColor="#C8A951"
            baseOpacity={0.38}
            enableBlur
            blurStrength={1.5}
            mode="enter"
          >
            {t.hero.subtitle}
          </ScrollReveal>
        </DelayedFade>

        <DelayedFade delay={0.18} disableMotion={disableMotion} motionKey={motionKey}>
          <div className="mt-8 flex w-full justify-center sm:mt-9">
            <Link
              href={withLocale("/postuler", lang)}
              className="inline-flex min-h-11 w-full min-w-0 max-w-sm items-center justify-center gap-2 rounded-full border border-gold/40 bg-transparent px-5 py-3 text-center font-util text-[0.75rem] uppercase tracking-[0.14em] text-cream/90 transition-[background-color,color,border-color,transform] duration-300 hover:border-gold hover:bg-gold hover:text-green-abyss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss active:scale-[0.98] sm:w-auto sm:max-w-none sm:px-7 sm:tracking-[0.25em] sm:text-[0.8125rem]"
            >
              <span>{t.hero.ctaPrimary}</span>
              <span aria-hidden="true" className="text-[0.9em]">
                ↗
              </span>
            </Link>
          </div>
        </DelayedFade>
      </div>

      <div className="relative z-10 mt-auto w-full min-w-0 shrink-0 px-page pb-[max(1.5rem,env(safe-area-inset-bottom,0px))] pt-[4.5rem] sm:pt-20">
        <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-2 sm:gap-4">
          <DelayedFade delay={0.22} disableMotion={disableMotion} motionKey={motionKey} className="min-w-0">
            <HeroCoords label={t.hero.coordMontrealLabel} value={t.hero.coordMontreal} />
          </DelayedFade>

          <DelayedFade delay={0.25} disableMotion={disableMotion} motionKey={motionKey} className="min-w-0 justify-self-center">
            <HeroScrollArrow label={t.hero.scrollLabel} />
          </DelayedFade>

          <DelayedFade delay={0.22} disableMotion={disableMotion} motionKey={motionKey} className="min-w-0">
            <HeroCoords
              align="right"
              label={t.hero.coordMeccaLabel}
              value={t.hero.coordMecca}
            />
          </DelayedFade>
        </div>
      </div>
    </section>
  );
}
