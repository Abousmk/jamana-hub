"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import LanguageLink from "@/components/LanguageLink";
import SocialIcon from "@/components/ui/SocialIcons";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";
import { NAV_LINKS } from "@/lib/navLinks";
import { SOCIAL_LINKS } from "@/lib/social";

const LINKS = NAV_LINKS.filter(({ href }) => href !== "/");
const SPRING = { type: "spring", stiffness: 420, damping: 38 };

/**
 * Computer menu bar, after the SlideTabs component. One pill slides under the
 * tab being pointed at or focused, and rests on the current page. The bar keeps
 * its own list of tab elements and measures those, so each tab only needs an
 * ordinary callback ref.
 */
export default function NavTabs({ current }) {
  const { t, lang } = useLang();
  const reduced = useReducedMotion();
  const barRef = useRef(null);
  const tabs = useRef(new Map());
  const groupRef = useRef(null);
  const toggleRef = useRef(null);
  const closing = useRef(0);
  const [pointed, setPointed] = useState(null);
  // null, "hover" while the pointer is over it, or "pinned" after a click.
  const [panel, setPanel] = useState(null);

  const x = useMotionValue(0);
  const width = useMotionValue(0);
  const opacity = useMotionValue(0);

  const resting = LINKS.find(({ href }) => href === current)?.key ?? null;
  const target = pointed ?? (panel ? "reseaux" : resting);

  const place = useCallback(
    (instant) => {
      const el = target ? tabs.current.get(target) : null;
      const fade = { duration: reduced ? 0 : 0.2 };
      if (!el) {
        animate(opacity, 0, fade);
        return;
      }
      // Appearing from nothing: take the place directly instead of sliding in.
      if (instant || reduced || opacity.get() < 0.05) {
        x.jump(el.offsetLeft);
        width.jump(el.offsetWidth);
      } else {
        animate(x, el.offsetLeft, SPRING);
        animate(width, el.offsetWidth, SPRING);
      }
      animate(opacity, 1, fade);
    },
    [target, reduced, x, width, opacity],
  );

  const latest = useRef(place);
  useEffect(() => {
    latest.current = place;
    place(false);
  }, [place]);

  useEffect(() => {
    // Fonts, language and window size all change the tabs' widths.
    const observer = new ResizeObserver(() => latest.current(true));
    observer.observe(barRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!panel) return undefined;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      if (groupRef.current?.contains(document.activeElement)) toggleRef.current?.focus();
      setPanel(null);
    };
    const onDown = (event) => {
      if (!groupRef.current?.contains(event.target)) setPanel(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [panel]);

  useEffect(() => () => window.clearTimeout(closing.current), []);

  const register = useCallback((el) => {
    const { tab: key } = el.dataset;
    const list = tabs.current;
    list.set(key, el);
    return () => list.delete(key);
  }, []);

  const tab = (key) => ({
    ref: register,
    "data-tab": key,
    className: "nav-tab",
    "data-lit": target === key,
    onPointerEnter: (event) => {
      if (event.pointerType !== "touch") setPointed(key);
    },
    onFocus: (event) => {
      if (event.target.matches(":focus-visible")) setPointed(key);
    },
    onBlur: () => setPointed(null),
  });

  const openOnHover = (event) => {
    if (event.pointerType === "touch") return;
    window.clearTimeout(closing.current);
    setPanel((state) => state ?? "hover");
  };

  const closeOnLeave = () => {
    window.clearTimeout(closing.current);
    closing.current = window.setTimeout(() => setPanel((state) => (state === "hover" ? null : state)), 180);
  };

  const networks = tab("reseaux");

  return (
    <nav className="nav-bar" aria-label={t.nav.label}>
      <ul ref={barRef} className="nav-tabs" onPointerLeave={() => setPointed(null)}>
        {LINKS.map(({ key, href }) => (
          <li key={key} {...tab(key)}>
            <Link
              href={withLocale(href, lang)}
              aria-current={current === href ? "page" : undefined}
              className="nav-tab-link"
            >
              {t.nav[key]}
            </Link>
          </li>
        ))}
        <li
          {...networks}
          onPointerEnter={(event) => {
            networks.onPointerEnter(event);
            openOnHover(event);
          }}
          onPointerLeave={closeOnLeave}
          onBlur={(event) => {
            networks.onBlur();
            if (!groupRef.current?.contains(event.relatedTarget) && event.relatedTarget) setPanel(null);
          }}
        >
          <div ref={groupRef}>
            <button
              ref={toggleRef}
              type="button"
              className="nav-tab-link"
              aria-expanded={Boolean(panel)}
              aria-controls="nav-networks"
              onClick={() => setPanel((state) => (state === "pinned" ? null : "pinned"))}
            >
              {t.nav.reseaux}
              <svg className="nav-chevron" viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="m2 4 4 4 4-4" />
              </svg>
            </button>
            <div id="nav-networks" className="nav-panel" data-open={Boolean(panel)}>
              <ul className="nav-panel-list">
                {SOCIAL_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="nav-panel-link">
                      <SocialIcon name={label} />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </li>
        <li {...tab("lang")}>
          <LanguageLink short className="nav-tab-link" />
        </li>
        <motion.li className="nav-pill" style={{ x, width, opacity }} aria-hidden="true" />
      </ul>
    </nav>
  );
}
