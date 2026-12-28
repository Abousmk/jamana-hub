"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { lenisRef } from "@/lib/lenisRef";
import { SCROLL_LOCK_EVENT, SCROLL_UNLOCK_EVENT } from "@/lib/scrollLock";

gsap.registerPlugin(ScrollTrigger);

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function pageTop(el) {
  let top = 0;
  let node = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent;
  }
  return Math.round(top);
}

function maxScroll() {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
}

/** Settled stops: hero, each logo-story beat, Nom du jour, invitation, footer. */
function collectSnaps() {
  const points = [0];
  const story = document.querySelector(".story");
  if (story) {
    const top = pageTop(story);
    const travel = Math.max(0, story.offsetHeight - window.innerHeight);
    const pinned = getComputedStyle(story.querySelector(".story-stage") || story).position === "sticky";
    if (pinned && travel > 0) {
      const marks = (story.dataset.snaps || "0,0.22,0.42,0.62,0.92")
        .split(",")
        .map(Number)
        .filter((n) => Number.isFinite(n));
      marks.forEach((p) => points.push(Math.round(top + travel * clamp(p, 0, 1))));
    } else {
      story.querySelectorAll(".story-panel, .story-stats").forEach((panel) => {
        points.push(pageTop(panel));
      });
    }
  }

  const night = document.querySelector(".cover") || document.querySelector(".night");
  const invitation = document.querySelector(".invitation");
  const footer = document.querySelector(".site-footer");
  if (night) points.push(pageTop(night));
  if (invitation) points.push(pageTop(invitation));
  if (footer) points.push(Math.min(pageTop(footer), maxScroll()));
  points.push(maxScroll());

  return [...new Set(points.map((n) => clamp(Math.round(n), 0, maxScroll())))].sort((a, b) => a - b);
}

function nearest(points, y) {
  return points.reduce((best, point) => (Math.abs(point - y) < Math.abs(best - y) ? point : best), points[0] ?? 0);
}

/**
 * Homepage only. Scroll settles on one full screen at a time. Mid-scroll, the
 * incoming section reveals while its photograph drifts. Reduced motion skips
 * the snap and the forced motion, and still keeps one readable screen per stop.
 */
export default function HomeScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const html = document.documentElement;
    html.dataset.homeSnap = "1";

    const screens = gsap.utils.toArray(".screen, .site-footer");
    const reveals = [];

    screens.forEach((screen) => {
      const inner = gsap.utils.toArray(".screen-reveal", screen);
      if (!inner.length || reduced) return;
      const tween = gsap.fromTo(
        inner,
        { y: 56, opacity: 0.18 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: screen,
            start: "top 92%",
            end: "top 18%",
            scrub: 0.45,
          },
        },
      );
      reveals.push(tween);
    });

    const heroFilm = document.querySelector(".scene-first .film");
    let heroTween;
    if (heroFilm && !reduced) {
      heroTween = gsap.to(heroFilm, {
        yPercent: 16,
        ease: "none",
        scrollTrigger: {
          trigger: ".scene-first",
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
    }

    if (reduced) {
      return () => {
        delete html.dataset.homeSnap;
        reveals.forEach((tween) => {
          tween.scrollTrigger?.kill();
          tween.kill();
        });
      };
    }

    let locked = false;
    let snapping = false;
    let idle = 0;
    let snaps = collectSnaps();

    let disposed = false;
    const refresh = () => {
      if (disposed) return;
      snaps = collectSnaps();
      ScrollTrigger.refresh();
    };

    const scrollTo = (y) => {
      const lenis = lenisRef.current;
      snapping = true;
      if (lenis) lenis.scrollTo(y, { duration: 0.72, lock: true });
      else window.scrollTo({ top: y, behavior: "smooth" });
      window.setTimeout(() => {
        snapping = false;
      }, 780);
    };

    const settle = () => {
      if (locked || snapping) return;
      // Let a programmatic scroll, such as back to top, finish first.
      if (lenisRef.travelling) {
        idle = window.setTimeout(settle, 140);
        return;
      }
      snaps = collectSnaps();
      const y = window.scrollY;
      const target = nearest(snaps, y);
      if (Math.abs(target - y) < 3) return;
      scrollTo(target);
    };

    const onScroll = () => {
      if (locked || snapping) return;
      window.clearTimeout(idle);
      idle = window.setTimeout(settle, 140);
    };

    const lock = () => {
      locked = true;
      window.clearTimeout(idle);
    };
    const unlock = () => {
      locked = false;
      refresh();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    const lenis = lenisRef.current;
    lenis?.on("scroll", onScroll);
    window.addEventListener("resize", refresh);
    window.addEventListener(SCROLL_LOCK_EVENT, lock);
    window.addEventListener(SCROLL_UNLOCK_EVENT, unlock);
    document.fonts?.ready.then(refresh);
    const later = window.setTimeout(refresh, 400);

    return () => {
      disposed = true;
      delete html.dataset.homeSnap;
      window.clearTimeout(idle);
      window.clearTimeout(later);
      window.removeEventListener("scroll", onScroll);
      lenis?.off("scroll", onScroll);
      window.removeEventListener("resize", refresh);
      window.removeEventListener(SCROLL_LOCK_EVENT, lock);
      window.removeEventListener(SCROLL_UNLOCK_EVENT, unlock);
      // The footer outlives the homepage, so its inline styles must go too.
      reveals.forEach((tween) => {
        tween.scrollTrigger?.kill();
        tween.revert();
      });
      heroTween?.scrollTrigger?.kill();
      heroTween?.kill();
    };
  }, []);

  return null;
}
