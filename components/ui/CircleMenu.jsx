"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Home,
  Menu,
  Play,
  Send,
  Share2,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";
import { useMotionActive } from "@/lib/useMotionActive";
import { ACTIVE_SOCIAL_LINKS } from "@/lib/social";

const TILE_CLASS = cn(
  "flex h-[5.5rem] w-full min-w-0 flex-col items-center justify-center gap-1.5 rounded-2xl border border-gold/25",
  "bg-green-deep px-2 py-2 text-cream shadow-[0_4px_24px_rgba(10,28,21,0.45)]",
  "transition-[border-color,background-color,box-shadow] duration-300",
  "hover:border-gold/70 hover:bg-green-mid hover:shadow-[0_0_22px_rgba(200,169,81,0.35)]",
  "hover:[&_span]:text-gold focus-visible:[&_span]:text-gold",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
);

function TikTokGlyph({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M14.5 3c.4 2.6 1.9 4.4 4.5 4.7v2.5c-1.5 0-2.9-.5-4.1-1.3v6.6c0 3.4-2.7 6.2-6.2 6.2S2.5 18.9 2.5 15.5 5.2 9.3 8.7 9.3c.4 0 .8 0 1.2.1v2.7c-.4-.1-.8-.2-1.2-.2-2 0-3.6 1.6-3.6 3.6s1.6 3.6 3.6 3.6 3.6-1.6 3.6-3.6V3h2.2z" />
    </svg>
  );
}

function YoutubeGlyph({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M22.5 7.2a3 3 0 0 0-2.1-2.1C18.6 4.6 12 4.6 12 4.6s-6.6 0-8.4.5A3 3 0 0 0 1.5 7.2 31.5 31.5 0 0 0 1 12a31.5 31.5 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.8.5 8.4.5 8.4.5s6.6 0 8.4-.5a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 23 12a31.5 31.5 0 0 0-.5-4.8zM10 15.2V8.8L15.5 12 10 15.2z" />
    </svg>
  );
}

function LanguageRow({ lang, setLang }) {
  return (
    <div
      className="flex items-center gap-1 font-util text-[0.65rem] uppercase tracking-[0.12em]"
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => setLang("fr")}
        className={cn(
          "rounded px-1.5 py-0.5 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
          lang === "fr" ? "text-gold" : "text-cream/45 hover:text-cream/70",
        )}
        aria-pressed={lang === "fr"}
      >
        FR
      </button>
      <span className="text-cream/25" aria-hidden="true">
        |
      </span>
      <button
        type="button"
        onClick={() => setLang("en")}
        className={cn(
          "rounded px-1.5 py-0.5 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
          lang === "en" ? "text-gold" : "text-cream/45 hover:text-cream/70",
        )}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
    </div>
  );
}

function SocialGlyph({ link }) {
  if (link.iconSrc) {
    return (
      <Image
        src={link.iconSrc}
        alt=""
        width={22}
        height={22}
        className="h-[1.375rem] w-[1.375rem] object-contain"
        aria-hidden
      />
    );
  }
  if (link.icon === "youtube") {
    return <YoutubeGlyph className="h-[1.2rem] w-[1.2rem] text-gold" />;
  }
  return <TikTokGlyph className="h-[1.2rem] w-[1.2rem] text-gold" />;
}

export default function CircleMenu({ className, onOpenChange }) {
  const { lang, setLang, t } = useLang();
  const { mounted, reducedMotion } = useMotionActive();
  const [open, setOpen] = useState(false);
  const [socialOpen, setSocialOpen] = useState(false);

  const items = useMemo(
    () => [
      {
        key: "accueil",
        label: t.nav.accueil,
        href: withLocale("/", lang),
        icon: Home,
      },
      {
        key: "media",
        label: t.nav.media,
        href: withLocale("/media", lang),
        icon: Play,
      },
      {
        key: "reseaux",
        label: t.nav.reseaux,
        icon: Share2,
        action: "social",
      },
      {
        key: "postuler",
        label: t.nav.postuler,
        href: withLocale("/postuler", lang),
        icon: Send,
      },
      {
        key: "guide",
        label: t.nav.guide,
        href: withLocale("/guide", lang),
        icon: BookOpen,
      },
    ],
    [t.nav, lang],
  );

  const close = useCallback(() => {
    setOpen(false);
    setSocialOpen(false);
  }, []);

  useEffect(() => {
    onOpenChange?.(open);
  }, [open, onOpenChange]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const fade = reducedMotion
    ? { duration: 0.12 }
    : { duration: 0.22, ease: [0.22, 1, 0.36, 1] };

  const overlay = mounted
    ? createPortal(
        <AnimatePresence>
          {open ? (
            <>
              <motion.button
                type="button"
                key="backdrop"
                aria-label="Fermer le menu"
                className="fixed inset-0 z-[100] cursor-default bg-green-abyss/85"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0.01 : 0.25 }}
                onClick={close}
              />

              <div
                key="menu-layer"
                className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center overflow-x-clip px-page"
                role="dialog"
                aria-modal="true"
                aria-label="Navigation"
              >
                <motion.div
                  className="pointer-events-auto w-[min(92vw,22.5rem)] rounded-3xl border border-gold/20 bg-green-abyss/95 p-4 shadow-[0_12px_48px_rgba(10,28,21,0.65)]"
                  initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
                  transition={fade}
                >
                  <div className="mb-3 flex justify-center">
                    <LanguageRow lang={lang} setLang={setLang} />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {items.map((item, index) => {
                      const Icon = item.icon;
                      const inner = (
                        <>
                          <Icon
                            className="h-[1.125rem] w-[1.125rem] text-gold"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span className="max-w-full truncate text-center font-util text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-cream/90">
                            {item.label}
                          </span>
                        </>
                      );

                      return (
                        <motion.div
                          key={item.key}
                          initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            ...fade,
                            delay: reducedMotion ? 0 : index * 0.03,
                          }}
                        >
                          {item.action === "social" ? (
                            <button
                              type="button"
                              className={cn(
                                TILE_CLASS,
                                socialOpen && "border-gold/55 bg-green-mid",
                              )}
                              aria-expanded={socialOpen}
                              onClick={() => setSocialOpen((v) => !v)}
                            >
                              {inner}
                            </button>
                          ) : (
                            <Link
                              href={item.href}
                              onClick={close}
                              className={TILE_CLASS}
                            >
                              {inner}
                            </Link>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>

                  <AnimatePresence initial={false}>
                    {socialOpen ? (
                      <motion.div
                        key="social-row"
                        className="mt-2.5 grid grid-cols-2 gap-2.5"
                        initial={{ opacity: 0, y: reducedMotion ? 0 : 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: reducedMotion ? 0 : 4 }}
                        transition={fade}
                      >
                        {ACTIVE_SOCIAL_LINKS.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={close}
                            className={TILE_CLASS}
                          >
                            <SocialGlyph link={link} />
                            <span className="max-w-full truncate text-center font-util text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-cream/90">
                              {link.label}
                            </span>
                          </a>
                        ))}
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              </div>
            </>
          ) : null}
        </AnimatePresence>,
        document.body,
      )
    : null;

  return (
    <>
      <div className={cn("relative", className)}>
        <motion.button
          type="button"
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
          className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gold text-green-abyss shadow-[0_0_20px_rgba(200,169,81,0.35)] transition-[transform,opacity] duration-300 hover:shadow-[0_0_28px_rgba(200,169,81,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss active:scale-95"
          whileTap={mounted && !reducedMotion ? { scale: 0.94 } : undefined}
        >
          {open ? (
            <X className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
          )}
        </motion.button>
      </div>
      {overlay}
    </>
  );
}
