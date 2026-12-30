"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { cancelFrame, frame, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/*
 * CircularText from React Bits (https://reactbits.dev), adapted:
 * - sized by its container, so it follows the viewport without JavaScript;
 * - the phrase is written once, and its letters are spaced by their real
 *   width so that single copy fills the whole circle;
 * - on touch, vertical swipes still scroll the page.
 */

const HOVER_SPEED = { slowDown: 0.5, speedUp: 4, pause: 0 };
const MAX_FLING = 1440;

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** Rough widths for the server render, replaced by measured ones. */
const guess = (glyph) => {
  if (glyph === " ") return 0.34;
  return /[iljtfr'·]/.test(glyph) ? 0.4 : 0.6;
};

export default function CircularText({
  text,
  separator = " · ",
  repeat = 1,
  spinDuration = 36,
  onHover = "slowDown",
  className = "",
  children,
}) {
  const rootRef = useRef(null);
  const glyphRefs = useRef([]);
  const stateRef = useRef({ dragging: false, fling: 0, cruise: 0, angle: null, travel: 0, samples: [] });
  const [widths, setWidths] = useState(null);
  const [dragging, setDragging] = useState(false);
  const reduceMotion = useReducedMotion();
  const rotation = useMotionValue(0);
  const speed = useSpring(1, { stiffness: 60, damping: 18 });
  const scale = useSpring(1, { stiffness: 300, damping: 20 });

  const glyphs = useMemo(() => Array.from(`${text}${separator}`), [text, separator]);

  const angles = useMemo(() => {
    const known = widths?.length === glyphs.length ? widths : glyphs.map(guess);
    const total = known.reduce((sum, w) => sum + w, 0) || 1;
    const turn = 360 / repeat;
    const result = [];
    for (let copy = 0; copy < repeat; copy += 1) {
      let cursor = 0;
      known.forEach((w) => {
        result.push((turn * (copy + (cursor + w / 2) / total)).toFixed(3));
        cursor += w;
      });
    }
    return result;
  }, [glyphs, repeat, widths]);

  useIsomorphicLayoutEffect(() => {
    let alive = true;
    const measure = () => {
      if (!alive) return;
      // Shares of one em, so the result holds at every size.
      const next = glyphs.map((_, i) => {
        const el = glyphRefs.current[i];
        return el ? el.offsetWidth / parseFloat(getComputedStyle(el).fontSize) : 0;
      });
      if (next.some((w) => w > 0)) setWidths(next);
    };
    measure();
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      alive = false;
    };
  }, [glyphs]);

  useEffect(() => {
    const root = rootRef.current;
    const state = stateRef.current;
    state.cruise = spinDuration > 0 && !reduceMotion ? 360 / spinDuration : 0;
    if (!root || reduceMotion) return undefined;

    const spin = ({ delta }) => {
      if (state.dragging) return;
      const dt = Math.min(delta, 100) / 1000;
      state.fling *= Math.exp(-dt / 0.7);
      if (Math.abs(state.fling) < 1) state.fling = 0;
      const velocity = state.cruise * speed.get() + state.fling;
      if (velocity) rotation.set((rotation.get() + velocity * dt) % 360);
    };

    let running = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === running) return;
      running = entry.isIntersecting;
      if (running) frame.update(spin, true);
      else cancelFrame(spin);
    });
    observer.observe(root);

    return () => {
      observer.disconnect();
      cancelFrame(spin);
    };
  }, [spinDuration, reduceMotion, rotation, speed]);

  const pointerAngle = (event) => {
    const rect = rootRef.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    if (Math.hypot(dx, dy) < rect.width * 0.06) return null;
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  };

  const handleEnter = (event) => {
    if (event.pointerType !== "touch" && !reduceMotion) speed.set(HOVER_SPEED[onHover] ?? 1);
  };

  const handleLeave = () => speed.set(1);

  const handleDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const state = stateRef.current;
    state.dragging = true;
    state.fling = 0;
    state.angle = pointerAngle(event);
    state.travel = 0;
    state.samples = [[event.timeStamp, 0]];
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setDragging(true);
    if (!reduceMotion) scale.set(0.97);
  };

  const handleMove = (event) => {
    const state = stateRef.current;
    if (!state.dragging) return;
    const angle = pointerAngle(event);
    if (angle === null) return;
    if (state.angle !== null) {
      let delta = angle - state.angle;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      state.travel += delta;
      rotation.set((rotation.get() + delta) % 360);
      state.samples.push([event.timeStamp, state.travel]);
      while (state.samples.length > 2 && event.timeStamp - state.samples[0][0] > 100) state.samples.shift();
    }
    state.angle = angle;
  };

  // Also runs on pointercancel, when the browser takes a vertical swipe over.
  const handleUp = (event) => {
    const state = stateRef.current;
    if (!state.dragging) return;
    state.dragging = false;
    setDragging(false);
    scale.set(1);
    const [startTime, startTravel] = state.samples[0];
    const lastTime = state.samples[state.samples.length - 1][0];
    const elapsed = event.timeStamp - startTime;
    const velocity =
      elapsed > 0 && event.timeStamp - lastTime < 80 ? ((state.travel - startTravel) / elapsed) * 1000 : 0;
    state.fling = reduceMotion ? 0 : clamp(velocity, -MAX_FLING, MAX_FLING);
  };

  return (
    <div
      ref={rootRef}
      className={`circular-text ${className}`}
      data-dragging={dragging}
      // In container units: longer phrases get smaller letters.
      style={{ fontSize: `${Math.min(7.4, 620 / (glyphs.length * repeat)).toFixed(2)}cqi` }}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      onPointerMove={handleMove}
      onPointerDown={handleDown}
      onPointerUp={handleUp}
      onPointerCancel={handleUp}
    >
      <motion.div className="circular-text-body" style={{ scale }}>
        <motion.div className="circular-text-ring" role="img" aria-label={text} style={{ rotate: rotation }}>
          {angles.map((angle, i) => (
            <span key={i} className="circular-text-letter" style={{ transform: `rotate(${angle}deg)` }}>
              <span
                ref={(el) => {
                  if (i < glyphs.length) glyphRefs.current[i] = el;
                }}
              >
                {glyphs[i % glyphs.length]}
              </span>
            </span>
          ))}
        </motion.div>
        {children ? <div className="circular-text-center">{children}</div> : null}
      </motion.div>
    </div>
  );
}
