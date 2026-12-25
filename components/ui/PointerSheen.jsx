"use client";

import { useEffect, useRef } from "react";
import { useMotionActive } from "@/lib/useMotionActive";

const FINE_POINTER_MQ = "(hover: hover) and (pointer: fine)";

/**
 * Restrained gold sheen that follows the pointer. Desktop + motion only.
 * Sits above the weave, under page content.
 */
export default function PointerSheen() {
  const layerRef = useRef(null);
  const { motionActive, mounted } = useMotionActive();

  useEffect(() => {
    const el = layerRef.current;
    if (!el || !mounted || !motionActive) return undefined;
    if (!window.matchMedia(FINE_POINTER_MQ).matches) return undefined;

    let raf = 0;
    let x = -9999;
    let y = -9999;
    let visible = false;

    const paint = () => {
      raf = 0;
      el.style.setProperty("--sheen-x", `${x}px`);
      el.style.setProperty("--sheen-y", `${y}px`);
      el.style.opacity = visible ? "1" : "0";
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const onMove = (event) => {
      x = event.clientX;
      y = event.clientY;
      visible = true;
      wake();
    };

    const onLeave = () => {
      visible = false;
      wake();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [mounted, motionActive]);

  return (
    <div
      ref={layerRef}
      className="pointer-sheen pointer-events-none fixed inset-0 z-[1]"
      aria-hidden="true"
    />
  );
}
