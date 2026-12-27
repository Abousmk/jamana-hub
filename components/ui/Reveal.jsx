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

    const inView = () => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    };

    if (inView()) return undefined;

    el.dataset.reveal = "wait";

    const show = () => {
      el.dataset.reveal = "in";
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };

    const onScroll = () => {
      if (inView() || el.getBoundingClientRect().bottom <= 0) show();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        show();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      delete el.dataset.reveal;
    };
  }, []);

  return <Tag ref={ref} style={{ ...style, "--i": index }} {...props} />;
}
