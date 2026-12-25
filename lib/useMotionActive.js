"use client";

import { useSyncExternalStore } from "react";

function subscribeMounted(onStoreChange) {
  // Client mount is immediate after hydration; no ongoing subscription needed.
  queueMicrotask(onStoreChange);
  return () => {};
}

function subscribeReducedMotion(onStoreChange) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

/** SSR-safe motion gate: static until mount, then respect prefers-reduced-motion. */
export function useMotionActive() {
  const mounted = useSyncExternalStore(subscribeMounted, () => true, () => false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );

  const motionActive = mounted && !reducedMotion;

  return {
    mounted,
    reducedMotion,
    motionActive,
    disableMotion: !motionActive,
    /** Remount key so motion `initial` runs after hydration, not SSR static state. */
    motionKey: motionActive ? "motion" : "static",
  };
}
