"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
} from "framer-motion";
import { useLang } from "@/lib/i18n";
import { useMotionActive } from "@/lib/useMotionActive";
import { EASE, fadeUp, stagger } from "@/lib/motion";
import { EMBLEM_SRC, IMAGE_QUALITY, IMAGE_SIZES } from "@/lib/imageConfig";

// intro6.jpg shows two recognizable faces. The file stays in /public/intro.
// The slideshow uses the empty mosque corridor instead.
const INTRO_IMAGES = [
  "/intro/intro1.jpg",
  "/intro/intro2.jpg",
  "/intro/intro3.jpg",
  "/intro/intro4.jpg",
  "/intro/intro5.jpg",
  "/images/mosque-hallway.png",
  "/intro/intro7.jpg",
];
const SLIDE_DURATION = 3.5;
const CROSSFADE = 2.4;
const CROSSFADE_REDUCED = 1.2;
const SLIDE_DURATION_REDUCED = 6;
const KEN_BURNS_DURATION = 14;

function IntroSlideshow({ reducedMotion }) {
  const [current, setCurrent] = useState(0);
  const slideMs = (reducedMotion ? SLIDE_DURATION_REDUCED : SLIDE_DURATION) * 1000;
  const fadeDuration = reducedMotion ? CROSSFADE_REDUCED : CROSSFADE;

  useEffect(() => {
    const id = window.setInterval(() => {
      setCurrent((c) => (c + 1) % INTRO_IMAGES.length);
    }, slideMs);
    return () => window.clearInterval(id);
  }, [slideMs]);

  const src = INTRO_IMAGES[current];

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={src}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: fadeDuration, ease: EASE }}
        >
          {reducedMotion ? (
            <Image
              src={src}
              alt=""
              fill
              priority={current === 0}
              quality={IMAGE_QUALITY.fullscreen}
              sizes={IMAGE_SIZES.full}
              className="object-cover"
            />
          ) : (
            <motion.div
              className="absolute inset-[-8%] will-change-transform"
              initial={{ scale: 1 }}
              animate={{ scale: 1.12 }}
              transition={{ duration: KEN_BURNS_DURATION, ease: "linear" }}
            >
              <Image
                src={src}
                alt=""
                fill
                priority={current === 0}
                quality={IMAGE_QUALITY.fullscreen}
                sizes={IMAGE_SIZES.full}
                className="object-cover"
              />
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Green gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,28,21,0.55), rgba(10,28,21,0.78))",
        }}
      />

      {/* Radial vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 35%, rgba(10,28,21,0.72) 100%)",
        }}
      />

      {/* Film grain */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(245,240,227,0.03) 2px,
            rgba(245,240,227,0.03) 4px
          ),
          repeating-linear-gradient(
            90deg,
            transparent,
            transparent 2px,
            rgba(200,169,81,0.02) 2px,
            rgba(200,169,81,0.02) 4px
          )`,
        }}
      />
    </div>
  );
}

function MouseGlow({ active }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active) return undefined;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      <div
        className="absolute h-[min(70vw,520px)] w-[min(70vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: pos.x,
          top: pos.y,
          background:
            "radial-gradient(circle, rgba(200,169,81,0.10) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}

export default function IntroGate() {
  const { setLang } = useLang();
  const { reducedMotion, mounted, motionKey } = useMotionActive();
  const [checked, setChecked] = useState(false);
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("jamana-lang");
    const path = window.location.pathname;
    const isEnRoute = path === "/en" || path.startsWith("/en/");

    if (saved === "fr" || saved === "en") {
      setVisible(false);
    } else if (isEnRoute) {
      // Explicit EN URL counts as language choice — skip splash, persist EN.
      setLang("en");
      setVisible(false);
    } else {
      setVisible(true);
    }
    setChecked(true);
  }, [setLang]);

  useEffect(() => {
    if (!visible) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const complete = useCallback(
    (lang) => {
      setLang(lang);
      document.documentElement.lang = lang;
      setExiting(true);
      window.setTimeout(() => setVisible(false), 800);
    },
    [setLang],
  );

  if (!checked || !mounted || !visible) return null;

  const showGlow = !reducedMotion && isDesktop;

  return (
    <motion.div
      key={motionKey}
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-green-abyss${
        exiting ? " pointer-events-none" : ""
      }`}
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: 0.8, ease: EASE }}
      aria-modal="true"
      role="dialog"
      aria-label="Introduction Jamana Hub"
    >
      <IntroSlideshow reducedMotion={reducedMotion} />
      <MouseGlow active={showGlow} />

      <motion.div
        className="relative z-10 flex w-full max-w-lg flex-col items-center px-page py-10 text-center"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={fadeUp} className="mb-6">
          <Image
            src={EMBLEM_SRC}
            alt="Emblème Jamana"
            width={120}
            height={120}
            quality={IMAGE_QUALITY.emblem}
            sizes="110px"
            className="h-auto w-[88px] drop-shadow-[0_0_28px_rgba(200,169,81,0.45)] md:w-[110px]"
          />
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="mb-4 max-w-full font-util text-[0.65rem] uppercase tracking-[0.18em] text-gold md:text-xs md:tracking-[0.28em]"
        >
          FOI · AMBITION · EXCELLENCE
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="font-display text-balance text-[1.65rem] leading-tight text-cream md:text-4xl"
        >
          Bienvenue dans
          <br />
          <span className="italic text-gold-light">l&apos;univers de Jamana</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-3 font-body text-sm text-cream/55 md:text-base"
        >
          Welcome to the world of Jamana
        </motion.p>

        <motion.p
          variants={fadeUp}
          className="mt-8 font-util text-[0.7rem] uppercase tracking-[0.18em] text-cream/45 md:text-xs"
        >
          Choisis ta langue · Choose your language
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-5 flex w-full max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center"
        >
          <button
            type="button"
            onClick={() => complete("fr")}
            className="group rounded-sm border border-gold/50 bg-[rgba(200,169,81,0.08)] px-8 py-3.5 font-util text-sm uppercase tracking-[0.14em] text-cream backdrop-blur-md transition-[transform,background-color,color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-green-abyss hover:shadow-[0_8px_32px_rgba(200,169,81,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
          >
            Français
          </button>
          <button
            type="button"
            onClick={() => complete("en")}
            className="group rounded-sm border border-gold/50 bg-[rgba(200,169,81,0.08)] px-8 py-3.5 font-util text-sm uppercase tracking-[0.14em] text-cream backdrop-blur-md transition-[transform,background-color,color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-green-abyss hover:shadow-[0_8px_32px_rgba(200,169,81,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
          >
            English
          </button>
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => complete("fr")}
        className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom,0px))] left-1/2 z-20 max-w-[calc(100%-2rem)] -translate-x-1/2 font-util text-[0.7rem] uppercase tracking-[0.16em] text-cream/40 transition-opacity duration-300 hover:text-cream/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6, ease: EASE }}
      >
        Passer · Skip
      </motion.button>
    </motion.div>
  );
}
