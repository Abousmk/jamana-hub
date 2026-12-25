"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionActive } from "@/lib/useMotionActive";
import "./ScrollReveal.css";

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (v) => v * v * (3 - 2 * v);
const glowAt = (t) =>
  t <= 0 || t >= 1 ? 0 : t < 0.35 ? smooth(t / 0.35) : 1 - smooth((t - 0.35) / 0.65);

const DESKTOP_MQ = "(min-width: 768px)";

export default function ScrollReveal({
  children,
  baseOpacity = 0.22,
  enableBlur = true,
  blurStrength = 2.25,
  highlightColor = "#C8A951",
  /** "auto" = scrub on desktop, enter on mobile */
  mode = "auto",
  className = "",
  as: Tag = "div",
}) {
  const containerRef = useRef(null);
  const { motionActive } = useMotionActive();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MQ);
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const resolvedMode = mode === "auto" ? (isDesktop ? "scrub" : "enter") : mode;

  const words = useMemo(() => {
    const text = typeof children === "string" ? children : String(children ?? "");
    return text.split(/(\s+)/);
  }, [children]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const pieces = Array.from(el.querySelectorAll(".scroll-reveal-piece"));
    if (!pieces.length) return undefined;

    if (!motionActive) {
      pieces.forEach((piece) => {
        piece.style.opacity = "1";
        piece.style.filter = "";
        piece.style.color = "";
      });
      return undefined;
    }

    const span = 0.55;
    const gap = 0.06;
    const state = { p: 0 };
    const last = pieces.map(() => -1);

    const render = () => {
      const total = span + Math.max(0, pieces.length - 1) * gap;
      const at = state.p * total;
      pieces.forEach((piece, index) => {
        const t = clamp01((at - index * gap) / span);
        if (t === last[index]) return;
        last[index] = t;
        const fade = t;
        piece.style.opacity = (baseOpacity + (1 - baseOpacity) * fade).toFixed(3);
        piece.style.filter =
          enableBlur && t < 1
            ? `blur(${(blurStrength * (1 - t)).toFixed(2)}px)`
            : "";
        if (highlightColor) {
          const glow = glowAt(t);
          piece.style.color =
            glow > 0.002
              ? `color-mix(in srgb, ${highlightColor} ${(glow * 100).toFixed(1)}%, #F5F0E3)`
              : "";
        }
      });
    };

    pieces.forEach((piece) => {
      piece.style.willChange = "opacity, filter, color";
    });
    render();

    let tween;
    let scrubTween;
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 80%",
      onEnter: () => {
        if (resolvedMode === "scrub" || tween) return;
        tween = gsap.to(state, {
          p: 1,
          duration: span + pieces.length * gap,
          ease: "none",
          onUpdate: render,
        });
      },
      onEnterBack: () => {
        if (resolvedMode === "scrub") return;
        if (state.p < 1 && !tween) {
          tween = gsap.to(state, {
            p: 1,
            duration: Math.max(0.2, (1 - state.p) * 1.2),
            ease: "none",
            onUpdate: render,
          });
        }
      },
    });

    if (resolvedMode === "scrub") {
      trigger.kill();
      scrubTween = gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          end: "bottom 45%",
          scrub: true,
        },
      });
    }

    return () => {
      tween?.kill();
      scrubTween?.kill();
      trigger.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill();
      });
      pieces.forEach((piece) => {
        piece.style.opacity = "";
        piece.style.filter = "";
        piece.style.color = "";
        piece.style.willChange = "";
      });
    };
  }, [
    motionActive,
    baseOpacity,
    enableBlur,
    blurStrength,
    highlightColor,
    resolvedMode,
    words,
  ]);

  const text = typeof children === "string" ? children : null;

  return (
    <Tag ref={containerRef} className={`scroll-reveal ${className}`.trim()}>
      {text ? <p className="sr-only">{text}</p> : null}
      <span className="scroll-reveal-text" aria-hidden={text ? "true" : undefined}>
        {words.map((part, i) =>
          part.trim() === "" ? (
            part
          ) : (
            <span key={`${part}-${i}`} className="scroll-reveal-word">
              <span className="scroll-reveal-piece">{part}</span>
            </span>
          ),
        )}
      </span>
    </Tag>
  );
}
