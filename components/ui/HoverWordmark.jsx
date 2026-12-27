"use client";

import { useEffect, useId, useRef } from "react";

/**
 * JAMANA in Libre Bodoni (SIL Open Font License), as outlines with their
 * overlaps merged, so the strokes stay clean at any size.
 */
const LETTERS = [
  "M24 21.6Q13 21.6 6.5 15.6Q0 9.6 0 1Q0 -6.4 4.2 -10.2Q8.4 -14 13.6 -14Q19 -14 22.6 -10.3Q26.2 -6.6 26.2 -1.4Q26.2 2.8 24.4 5.5Q22.6 8.2 22.6 11Q22.6 13 24 14Q25.4 15 27.4 15Q31 15 34.1 11.6Q37.2 8.2 39.1 -0.5Q41 -9.2 41 -25V-145.8H15V-150.8H85.8V-145.8H67.8V-25Q67.8 -15.6 64.2 -7.2Q60.6 1.2 54.4 7.7Q48.2 14.2 40.3 17.9Q32.4 21.6 24 21.6Z",
  "M104.6 0V-5H122.4L174 -153.2H180L229.6 -5H248V0H179.4V-5H202.8L188.6 -47.2H143.6V-47.6L129 -5H152.6V0ZM165.8 -113 145.2 -52.2H187L166.6 -113Z",
  "M330.8 1.8 288 -133H287.2V-5H309.2V0H257.4V-5H279.4V-145.8H257.4V-150.8H311.6L343.4 -45.2H344.2L376.8 -150.8H429.4V-145.8H407.4V-5H429.4V0H358.6V-5H380.6V-133H379.8L338 1.8Z",
  "M438.6 0V-5H456.4L508 -153.2H514L563.6 -5H582V0H513.4V-5H536.8L522.6 -47.2H477.6V-47.6L463 -5H486.6V0ZM499.8 -113 479.2 -52.2H521L500.6 -113Z",
  "M709.4 2.4 622.2 -136.6H621.4V-5H643.4V0H591.6V-5H613.6V-145.8H591.6V-150.8H645.8L707 -53.6H707.8V-145.8H687.8V-150.8H735.6V-145.8H715.6V2.4Z",
  "M744.6 0V-5H762.4L814 -153.2H820L869.6 -5H888V0H819.4V-5H842.8L828.6 -47.2H783.6V-47.6L769 -5H792.6V0ZM805.8 -113 785.2 -52.2H827L806.6 -113Z",
];

const VIEW = { x: -4, y: -158, width: 896, height: 184 };

/**
 * The outline draws itself on entry. Under the pointer, a gold light fills the
 * letters and follows; without a hovering pointer it sweeps across by itself
 * while the word is on screen.
 */
export default function HoverWordmark() {
  const ref = useRef(null);
  const glowRef = useRef(null);
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");

  useEffect(() => {
    const svg = ref.current;
    const glow = glowRef.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hovers = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (still) {
      svg.dataset.drawn = "true";
      return undefined;
    }

    svg.dataset.drawn = "false";
    const spot = { x: 444, y: -70, r: 0, tx: 444, ty: -70, tr: 0 };
    let frame = 0;
    let visible = false;
    let started = 0;

    const tick = (now) => {
      frame = 0;
      if (!visible) return;
      if (!hovers) {
        if (!started) started = now + 1500;
        const t = Math.max(0, now - started) / 1000;
        spot.tx = 444 - Math.cos(t * 0.62) * 470;
        spot.ty = -72 + Math.sin(t * 0.9) * 34;
        spot.tr = now > started ? 205 : 0;
      }
      const ease = hovers ? 0.14 : 0.08;
      spot.x += (spot.tx - spot.x) * ease;
      spot.y += (spot.ty - spot.y) * ease;
      spot.r += (spot.tr - spot.r) * 0.09;
      glow.setAttribute("cx", spot.x.toFixed(1));
      glow.setAttribute("cy", spot.y.toFixed(1));
      glow.setAttribute("r", Math.max(0.01, spot.r).toFixed(1));
      const moving =
        Math.abs(spot.tx - spot.x) + Math.abs(spot.ty - spot.y) + Math.abs(spot.tr - spot.r) > 0.3;
      if (!hovers || moving) frame = window.requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = window.requestAnimationFrame(tick);
    };

    const watch = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (entry.intersectionRatio > 0.3) svg.dataset.drawn = "true";
        if (visible) wake();
      },
      { threshold: [0, 0.35] },
    );
    watch.observe(svg);

    const move = (event) => {
      const box = svg.getBoundingClientRect();
      spot.tx = VIEW.x + ((event.clientX - box.left) / box.width) * VIEW.width;
      spot.ty = VIEW.y + ((event.clientY - box.top) / box.height) * VIEW.height;
      if (spot.tr === 0 && spot.r < 4) {
        spot.x = spot.tx;
        spot.y = spot.ty;
      }
      spot.tr = 190;
      wake();
    };
    const leave = () => {
      spot.tr = 0;
      wake();
    };
    if (hovers) {
      svg.addEventListener("pointermove", move);
      svg.addEventListener("pointerleave", leave);
    }

    return () => {
      window.cancelAnimationFrame(frame);
      watch.disconnect();
      svg.removeEventListener("pointermove", move);
      svg.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <svg
      ref={ref}
      className="wordmark"
      viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient
          id={`${id}-glow`}
          ref={glowRef}
          gradientUnits="userSpaceOnUse"
          cx="444"
          cy="-70"
          r="0.01"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E8D9A0" />
          <stop offset="0.5" stopColor="#C8A951" />
          <stop offset="1" stopColor="#E8D9A0" />
        </linearGradient>
        <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" {...VIEW}>
          <rect {...VIEW} fill={`url(#${id}-glow)`} />
        </mask>
      </defs>
      <rect {...VIEW} fill="transparent" />
      <g className="wordmark-line">
        {LETTERS.map((d, i) => (
          <path key={d} d={d} pathLength="1" style={{ "--i": i }} />
        ))}
      </g>
      <g className="wordmark-gold" mask={`url(#${id}-mask)`} fill={`url(#${id}-gold)`}>
        {LETTERS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}
