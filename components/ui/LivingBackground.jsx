"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const clamp = (v) => Math.min(1, Math.max(0, v));
const smooth = (v) => {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
};

/**
 * Real photographs behind a section. Scroll moves each plane at its own speed,
 * zooms slowly and crossfades to the next picture. Reduced motion keeps the
 * first photograph still. Off-screen sections stop updating.
 *
 * `cues` ties the crossfades to a pinned section: one [from, to] pair for each
 * scene after the first, as fractions of the pinned scroll.
 */
export default function LivingBackground({ scenes, className = "", triggerRef, cues }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const host = triggerRef?.current || root?.parentElement;
    if (!root || !host || !scenes.length) return undefined;

    const layers = [...root.querySelectorAll(".living-layer")];
    const planes = [...root.querySelectorAll(".living-plane")];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.matchMedia("(max-width: 767px)").matches;
    let visible = true;
    let last = -1;
    let span = { height: host.offsetHeight, view: window.innerHeight };

    const paint = (p) => {
      if (!visible) return;
      if (p === last) return;
      last = p;
      const n = layers.length;
      const travel = n <= 1 ? 0 : p * (n - 1);
      let shown = null;
      if (cues) {
        const { height, view } = span;
        const pinned = (p * (height + view) - view) / Math.max(1, height - view);
        shown = cues.map(([from, to]) => smooth((pinned - from) / (to - from)));
      }

      layers.forEach((layer, i) => {
        let opacity = 0;
        if (shown) {
          // The incoming photograph fades in over the one it replaces.
          const covered = i < n - 1 && shown[i] >= 1;
          opacity = covered ? 0 : i === 0 ? 1 : shown[i - 1];
        } else if (n === 1) opacity = 1;
        else if (i === 0) opacity = 1 - smooth(travel / 0.72);
        else if (i === n - 1) opacity = smooth((travel - (n - 1.72)) / 0.72);
        else {
          const fadeIn = smooth((travel - (i - 0.72)) / 0.72);
          const fadeOut = 1 - smooth((travel - i) / 0.72);
          opacity = Math.min(fadeIn, fadeOut);
        }
        layer.style.opacity = opacity.toFixed(3);
      });

      planes.forEach((plane, i) => {
        if (still) {
          plane.style.transform = "translate3d(0,0,0) scale(1.04)";
          return;
        }
        const dir = i % 2 === 0 ? 1 : -1;
        const depth = 0.55 + (i % 3) * 0.28;
        const drift = narrow ? 1.6 : 3.4;
        const rise = narrow ? 2.2 : 5.2;
        const x = (p - 0.5) * drift * dir * depth;
        const y = (p - 0.5) * -rise * depth;
        const scale = 1.06 + p * (narrow ? 0.05 : 0.1) * depth;
        plane.style.transform = `translate3d(${x.toFixed(3)}%, ${y.toFixed(3)}%, 0) scale(${scale.toFixed(4)})`;
      });
    };

    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        last = -1;
        paint(still ? 0 : state.p);
      }
    });
    watch.observe(host);

    const state = { p: 0 };
    paint(0);

    if (still) {
      return () => watch.disconnect();
    }

    const tween = gsap.to(state, {
      p: 1,
      ease: "none",
      onUpdate: () => paint(state.p),
      scrollTrigger: {
        trigger: host,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.55,
        onRefresh: () => {
          span = { height: host.offsetHeight, view: window.innerHeight };
          last = -1;
          paint(state.p);
        },
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      watch.disconnect();
    };
  }, [scenes, triggerRef, cues]);

  return (
    <div ref={rootRef} className={`living-bg ${className}`} aria-hidden="true">
      {scenes.map((scene, i) => (
        <div
          key={scene.src}
          className="living-layer"
          style={{ opacity: i === 0 ? 1 : 0, background: cues ? "var(--abyss)" : undefined }}
        >
          <div
            className="living-plane"
            data-wide={scene.wide ? "" : undefined}
            data-lift={scene.lift ? "" : undefined}
            style={{
              opacity: scene.dim,
              "--pos": scene.position || "50% 50%",
              "--pos-tablet": scene.tablet || scene.position || "50% 50%",
              "--pos-mobile": scene.mobile || scene.tablet || scene.position || "50% 50%",
              "--zoom-mobile": scene.mobileZoom,
              "--lift": scene.lift,
              ...(scene.wide && {
                "--wide-h": scene.wide.height,
                "--wide-top": scene.wide.top,
                "--wide-x": scene.wide.x,
                "--ratio": scene.wide.ratio,
                "--wide-l": scene.wide.fadeLeft,
                "--wide-r": scene.wide.fadeRight,
              }),
            }}
          >
            {scene.wide ? (
              <Image
                src={scene.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 640px, 64px"
                quality={75}
                className="living-backdrop"
              />
            ) : null}
            <div className="living-frame">
              <Image
                src={scene.src}
                alt=""
                fill
                sizes={scene.sizes || "100vw"}
                quality={90}
                loading={i === 0 ? "eager" : "lazy"}
                className="object-cover"
              />
            </div>
          </div>
        </div>
      ))}
      <div className="living-scrim" />
    </div>
  );
}
