"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  SCROLL_LOCK_EVENT,
  SCROLL_UNLOCK_EVENT,
} from "@/lib/scrollLock";
import { lenisRef } from "@/lib/lenisRef";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

/** Sitewide Lenis, skipped when the visitor asks for reduced motion. */
export default function SmoothScroll({ children }) {
  // Pinned sections are measured again once fonts are in and the loader is gone.
  useEffect(() => {
    let live = true;
    const refresh = () => live && ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener(SCROLL_UNLOCK_EVENT, refresh);
    return () => {
      live = false;
      window.removeEventListener(SCROLL_UNLOCK_EVENT, refresh);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const lenis = new Lenis({
      autoRaf: false,
      anchors: true,
      lerp: 0.09,
    });
    lenisRef.current = lenis;

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.on("scroll", ScrollTrigger.update);

    const stop = () => lenis.stop();
    const start = () => lenis.start();
    window.addEventListener(SCROLL_LOCK_EVENT, stop);
    window.addEventListener(SCROLL_UNLOCK_EVENT, start);

    return () => {
      window.removeEventListener(SCROLL_LOCK_EVENT, stop);
      window.removeEventListener(SCROLL_UNLOCK_EVENT, start);
      gsap.ticker.remove(tick);
      if (lenisRef.current === lenis) lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  return children;
}
