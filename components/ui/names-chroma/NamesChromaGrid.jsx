"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { INSTAGRAM_SERIES_URL } from "@/lib/names";
import { useMotionActive } from "@/lib/useMotionActive";
import "./NamesChromaGrid.css";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const falloffStops = (softness) => {
  const core = clamp(1 - softness, 0, 0.95);
  const stops = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const u = clamp((t - core) / Math.max(0.0001, 1 - core), 0, 1);
    const alpha = 1 - u * u * u * (u * (u * 6 - 15) + 10);
    stops.push(`rgba(0, 0, 0, ${alpha.toFixed(3)}) ${(t * 100).toFixed(1)}%`);
  }
  return stops.join(", ");
};

function NameCard({ item, index, living = false, motionActive = true }) {
  const [flipped, setFlipped] = useState(false);
  const meaning = item.meaning || item.subtitle || "";

  const flipOn = () => setFlipped(true);
  const flipOff = () => setFlipped(false);
  const toggle = (e) => {
    // Mobile tap: flip in place; second tap / Instagram via "open" control
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    e.preventDefault();
    setFlipped((v) => !v);
  };

  const card = (
    <div
      className={`nchroma-card${flipped ? " is-flipped" : ""}${living ? " nchroma-card--living" : ""}`}
      data-nchroma-area=""
      style={{ "--nchroma-accent": "#C8A951" }}
      onMouseEnter={flipOn}
      onMouseLeave={flipOff}
      onFocus={flipOn}
      onBlur={flipOff}
    >
      <button
        type="button"
        className="nchroma-flip-hit"
        aria-pressed={flipped}
        aria-label={flipped ? item.title : meaning}
        onClick={toggle}
      />
      <div className="nchroma-flip">
        <div className="nchroma-face nchroma-face-front">
          <div className="nchroma-wash" />
          <div className="nchroma-lettering">
            {item.arabic ? (
              <p className="nchroma-arabic" dir="rtl" lang="ar">
                {item.arabic}
              </p>
            ) : null}
            <p className="nchroma-caslon">{item.title}</p>
            {item.subtitle ? (
              <p className="nchroma-jline">{item.subtitle}</p>
            ) : null}
          </div>
          <div className="nchroma-card-rim" />
          <div className="nchroma-card-glow" />
        </div>
        <div className="nchroma-face nchroma-face-back">
          <div className="nchroma-wash" />
          <div className="nchroma-lettering nchroma-lettering-back">
            <p className="nchroma-caslon nchroma-caslon-sm">{item.title}</p>
            <p className="nchroma-meaning">{meaning}</p>
            <a
              href={item.href || INSTAGRAM_SERIES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nchroma-open"
              onClick={(e) => e.stopPropagation()}
            >
              Instagram
            </a>
          </div>
          <div className="nchroma-card-rim" />
        </div>
      </div>
    </div>
  );

  if (!living || !motionActive) return card;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="nchroma-living-wrap"
      style={{ ["--nchroma-breathe-delay"]: `${index * 0.9}s` }}
    >
      {card}
    </motion.div>
  );
}

/**
 * @param {{
 *   items?: Array<{ title: string, subtitle?: string, meaning?: string, arabic?: string, href?: string, j?: number }>,
 *   columns?: number,
 *   minCardWidth?: number,
 *   gap?: number,
 *   radius?: number,
 *   softness?: number,
 *   damping?: number,
 *   fadeOut?: number,
 *   grayscale?: number,
 *   dim?: number,
 *   glow?: number,
 *   borderGlow?: number,
 *   aspectRatio?: string,
 *   cardRadius?: number,
 *   living?: boolean,
 * }} props
 */
export default function NamesChromaGrid({
  items = [],
  columns = 3,
  minCardWidth = 150,
  gap = 12,
  radius = 260,
  softness = 0.6,
  damping = 0.45,
  fadeOut = 0.6,
  grayscale = 0.5,
  dim = 0.08,
  glow = 0.5,
  borderGlow = 1,
  aspectRatio = "4 / 5",
  cardRadius = 6,
  living = false,
}) {
  const rootRef = useRef(null);
  const settingsRef = useRef({ damping, fadeOut });
  const placeRef = useRef(null);
  const { disableMotion } = useMotionActive();
  const motionActive = !disableMotion;

  useEffect(() => {
    settingsRef.current = { damping, fadeOut };
  }, [damping, fadeOut]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const state = {
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      power: 0,
      target: 0,
      primed: false,
    };
    let raf = 0;
    let last = 0;

    const place = () => {
      const box = root.getBoundingClientRect();
      root.querySelectorAll("[data-nchroma-area]").forEach((node) => {
        const rect = node.getBoundingClientRect();
        node.style.setProperty("--nchroma-ox", `${rect.left - box.left}px`);
        node.style.setProperty("--nchroma-oy", `${rect.top - box.top}px`);
      });
    };
    placeRef.current = place;

    const tick = (now) => {
      raf = 0;
      const s = settingsRef.current;
      if (!s) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const follow = reduce
        ? 1
        : 1 - Math.exp(-dt / Math.max(0.01, s.damping * 0.32));
      state.x += (state.tx - state.x) * follow;
      state.y += (state.ty - state.y) * follow;
      const span =
        state.target > state.power ? 0.1 : Math.max(0.02, s.fadeOut * 0.35);
      state.power +=
        (state.target - state.power) *
        (reduce ? 1 : 1 - Math.exp(-dt / span));
      root.style.setProperty("--nchroma-x", `${state.x.toFixed(2)}px`);
      root.style.setProperty("--nchroma-y", `${state.y.toFixed(2)}px`);
      root.style.setProperty("--nchroma-power", state.power.toFixed(4));
      const settled =
        Math.abs(state.tx - state.x) < 0.1 &&
        Math.abs(state.ty - state.y) < 0.1 &&
        Math.abs(state.target - state.power) < 0.002;
      if (settled) {
        state.power = state.target;
        root.style.setProperty("--nchroma-power", state.power.toFixed(4));
        last = 0;
      } else {
        raf = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (event) => {
      const box = root.getBoundingClientRect();
      state.tx = event.clientX - box.left;
      state.ty = event.clientY - box.top;
      if (!state.primed || state.power < 0.02) {
        state.x = state.tx;
        state.y = state.ty;
        state.primed = true;
      }
      state.target = 1;
      wake();
    };

    const onLeave = () => {
      state.target = 0;
      wake();
    };

    const resizeObserver = new ResizeObserver(place);
    resizeObserver.observe(root);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerdown", onMove);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointercancel", onLeave);
    place();

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerdown", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointercancel", onLeave);
      placeRef.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    placeRef.current?.();
  });

  const rootStyle = {
    "--nchroma-tile": "linear-gradient(180deg, #0D251D 0%, #0A1C15 100%)",
    "--nchroma-ink": "#F5F0E3",
    "--nchroma-cols": Math.max(1, Math.round(columns)),
    "--nchroma-min": `${Math.max(80, minCardWidth)}px`,
    "--nchroma-gap": `${Math.max(0, gap)}px`,
    "--nchroma-r": `${Math.max(20, radius)}px`,
    "--nchroma-stops": falloffStops(clamp(softness, 0, 1)),
    "--nchroma-gray": clamp(grayscale, 0, 1),
    "--nchroma-dim": clamp(dim, 0, 0.9),
    "--nchroma-glow": clamp(glow, 0, 1),
    "--nchroma-border": clamp(borderGlow, 0, 1),
    "--nchroma-ratio": aspectRatio,
    "--nchroma-radius": `${Math.max(0, cardRadius)}px`,
  };

  if (!items.length) return null;

  return (
    <div ref={rootRef} className="nchroma-grid" style={rootStyle}>
      <div className="nchroma-grid-inner">
        {items.map((item, index) => (
          <NameCard
            key={`${item.title}-${item.j ?? index}`}
            item={item}
            index={index}
            living={living}
            motionActive={motionActive}
          />
        ))}
      </div>
    </div>
  );
}
