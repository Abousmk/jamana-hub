"use client";

import { useEffect, useRef } from "react";

/**
 * Slow entrance for content below the fold. Content is visible by default and
 * only hidden once we know it is off screen, so nothing flashes on load and
 * everything stays readable without JavaScript or with reduced motion.
 */
export default function Reveal({ as: Tag = "div", index = 0, style, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight) return undefined;

    el.dataset.reveal = "wait";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "in";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      delete el.dataset.reveal;
    };
  }, []);

  return <Tag ref={ref} style={{ ...style, "--i": index }} {...props} />;
}
