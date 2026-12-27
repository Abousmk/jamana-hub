"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageLink from "@/components/LanguageLink";
import Logo from "@/components/ui/Logo";
import TextRoll from "@/components/ui/TextRoll";
import { useLang } from "@/lib/i18n";
import { stripLocalePrefix, withLocale } from "@/lib/locale";
import { NAV_LINKS } from "@/lib/navLinks";
import { lockPageScroll, unlockPageScroll } from "@/lib/scrollLock";
import { SOCIAL_LINKS } from "@/lib/social";

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Navbar() {
  const { t, lang } = useLang();
  const pathname = usePathname() || "/";
  const current = stripLocalePrefix(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openedPath, setOpenedPath] = useState(null);
  const [reseaux, setReseaux] = useState(false);
  const overlayRef = useRef(null);
  const buttonRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const menuOpen = open && openedPath === pathname;

  useEffect(() => {
    if (!menuOpen) return undefined;
    lockPageScroll();
    const overlay = overlayRef.current;
    const toggle = buttonRef.current;
    const previous = document.activeElement;
    const first = overlay?.querySelector(FOCUSABLE);
    first?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        setOpenedPath(null);
        return;
      }
      if (event.key !== "Tab" || !overlay) return;
      const nodes = [...overlay.querySelectorAll(FOCUSABLE)].filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      );
      if (!nodes.length) return;
      const firstNode = nodes[0];
      const lastNode = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === firstNode) {
        event.preventDefault();
        lastNode.focus();
      } else if (!event.shiftKey && document.activeElement === lastNode) {
        event.preventDefault();
        firstNode.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      unlockPageScroll();
      if (previous instanceof HTMLElement) previous.focus();
      else toggle?.focus();
    };
  }, [menuOpen]);

  const close = () => {
    setOpen(false);
    setOpenedPath(null);
    setReseaux(false);
  };

  const toggleMenu = () => {
    if (menuOpen) {
      close();
      return;
    }
    setOpenedPath(pathname);
    setOpen(true);
    setReseaux(false);
  };

  return (
    <>
      <header className="site-header" data-scrolled={scrolled} data-open={menuOpen}>
        <div className="shell flex items-center justify-between gap-3">
          <Link href={withLocale("/", lang)} className="shrink-0" onClick={close}>
            <Logo priority className="arrive" />
          </Link>
          <div className="flex items-center gap-4 md:gap-6">
            <nav className="hidden items-center gap-8 md:flex" aria-label={t.nav.label}>
              {NAV_LINKS.filter(({ href }) => href !== "/").map(({ key, href }) => (
                <Link
                  key={key}
                  href={withLocale(href, lang)}
                  aria-current={current === href ? "page" : undefined}
                  className="quiet-link"
                >
                  {t.nav[key]}
                </Link>
              ))}
              <LanguageLink short />
            </nav>
            <button
              ref={buttonRef}
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={toggleMenu}
            >
              <span className="sr-only">{menuOpen ? t.nav.close : t.nav.open}</span>
              <span className="menu-toggle-bars" data-open={menuOpen} aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        ref={overlayRef}
        className="menu-overlay"
        data-open={menuOpen}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <p id={titleId} className="sr-only">
          {t.nav.label}
        </p>
        <nav className="menu-overlay-nav" aria-label={t.nav.label}>
          <ul>
            {NAV_LINKS.map(({ key, href }) => (
              <li key={key}>
                <Link
                  href={withLocale(href, lang)}
                  aria-current={current === href ? "page" : undefined}
                  className="menu-link"
                  aria-label={t.nav[key]}
                  onClick={close}
                >
                  <TextRoll text={t.nav[key].toUpperCase()} />
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="menu-link"
                aria-label={t.nav.reseaux}
                aria-expanded={reseaux}
                onClick={() => setReseaux((value) => !value)}
              >
                <TextRoll text={t.nav.reseaux.toUpperCase()} />
              </button>
              {reseaux ? (
                <ul className="menu-social">
                  {SOCIAL_LINKS.map(({ label, href }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="menu-social-link"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          </ul>
          <div className="menu-overlay-lang" onClick={close}>
            <LanguageLink />
          </div>
        </nav>
      </div>
    </>
  );
}
