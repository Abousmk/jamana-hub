"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import LanguageLink from "@/components/LanguageLink";
import HoverWordmark from "@/components/ui/HoverWordmark";
import Logo from "@/components/ui/Logo";
import SocialIcon from "@/components/ui/SocialIcons";
import { useLang } from "@/lib/i18n";
import { CONTACT_EMAIL } from "@/lib/legal";
import { lenisRef } from "@/lib/lenisRef";
import { withLocale } from "@/lib/locale";
import { FOOTER_PHOTO } from "@/lib/media";
import { getLiveNameState } from "@/lib/namesCalendar";
import { NAV_LINKS } from "@/lib/navLinks";
import { SOCIAL_LINKS } from "@/lib/social";

const MINUTE = 60_000;

const clockParts = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** Ticks on each new minute, and again when a hidden tab comes back. */
function subscribeMinute(onChange) {
  let timer;
  const schedule = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      onChange();
      schedule();
    }, MINUTE - (Date.now() % MINUTE) + 20);
  };
  const onVisible = () => {
    onChange();
    schedule();
  };
  schedule();
  document.addEventListener("visibilitychange", onVisible);
  return () => {
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", onVisible);
  };
}

const readMinute = () => Math.floor(Date.now() / MINUTE);
const serverMinute = () => null;

function formatClock(minute, lang) {
  const parts = {};
  for (const p of clockParts.formatToParts(new Date(minute * MINUTE))) parts[p.type] = p.value;
  const hour = Number(parts.hour);
  if (lang === "en") {
    const h12 = hour % 12 || 12;
    return `${h12}:${parts.minute} ${hour < 12 ? "a.m." : "p.m."}`;
  }
  return `${hour}\u00a0h\u00a0${parts.minute}`;
}

function backToTop() {
  const lenis = lenisRef.current;
  if (lenis) {
    lenisRef.travelling = true;
    const done = () => {
      lenisRef.travelling = false;
    };
    lenis.scrollTo(0, { duration: 1.4, lock: true, force: true, onComplete: done });
    window.setTimeout(done, 1800);
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  document.getElementById("contenu")?.focus({ preventScroll: true });
}

/** Phrases that wrap as a whole, so no lone word ends up on the next line. */
function Phrases({ text, at }) {
  return text.split(at).map((part, i) => (
    <span key={part}>
      {i > 0 ? " " : null}
      <span className="footer-phrase">{part}</span>
    </span>
  ));
}

function Column({ title, label, children }) {
  return (
    <nav className="footer-col" aria-label={label || title}>
      <p className="label footer-col-title">{title}</p>
      <ul className="footer-links">{children}</ul>
    </nav>
  );
}

/** Site footer on the dark green ground. */
export default function Footer() {
  const { t, lang } = useLang();
  const f = t.footer;
  // Null on the server and during hydration, so the clock never mismatches.
  const minute = useSyncExternalStore(subscribeMinute, readMinute, serverMinute);
  const done = minute != null && getLiveNameState(new Date(minute * MINUTE)).status === "completed";

  return (
    <footer className="site-footer">
      <div className="footer-panel">
        <div className="footer-sky" aria-hidden="true">
          <Image
            src={FOOTER_PHOTO}
            alt=""
            fill
            sizes="(max-width: 767px) 200vw, 100vw"
            quality={75}
            className="object-cover"
          />
        </div>
        <div className="footer-top screen-reveal">
          <div className="footer-brand">
            <Link href={withLocale("/", lang)} className="inline-block">
              <Logo />
            </Link>
            <p className="footer-tagline">{f.tagline}</p>
            <p className="footer-blurb">{f.blurb}</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="footer-mail">
              {CONTACT_EMAIL}
            </a>
          </div>

          <div className="footer-cols">
            <Column title={f.colNav} label={f.nav}>
              {NAV_LINKS.map(({ key, href }) => (
                <li key={key}>
                  <Link href={withLocale(href, lang)} className="footer-link">
                    {t.nav[key]}
                  </Link>
                </li>
              ))}
            </Column>

            <Column title={f.colLegal}>
              <li>
                <Link href={withLocale("/mentions-legales", lang)} className="footer-link">
                  {f.legal.notice}
                </Link>
              </li>
              <li>
                <Link href={withLocale("/confidentialite", lang)} className="footer-link">
                  {f.legal.privacy}
                </Link>
              </li>
            </Column>

            <Column title={f.colFollow} label={f.follow}>
              {SOCIAL_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="footer-link">
                    <SocialIcon name={label} />
                    {label}
                  </a>
                </li>
              ))}
            </Column>
          </div>
        </div>

        <div className="footer-bottom screen-reveal">
          <div className="footer-status">
            <p className="footer-live">
              <span className="footer-dot" aria-hidden="true" />
              <span className="footer-live-text">{done ? f.statusDone : f.status}</span>
            </p>
            <p className="footer-clock">
              <span className="sr-only">{f.clockLabel}{lang === "fr" ? "\u00a0: " : ": "}</span>
              <span aria-hidden="true">{f.clockCity}</span>{" "}
              <time dateTime={minute != null ? new Date(minute * MINUTE).toISOString() : undefined}>
                {minute != null ? formatClock(minute, lang) : "\u00a0"}
              </time>
            </p>
          </div>

          <dl className="footer-coords">
            <div>
              <dt>{f.coordMontrealLabel}</dt>
              <dd>{f.coordMontreal}</dd>
            </div>
            <div title={f.qiblaTitle}>
              <dt>{f.qiblaLabel}</dt>
              <dd>
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="footer-qibla">
                  <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1" />
                  <path d="M8 3.2 10 10 8 8.8 6 10z" fill="currentColor" transform="rotate(58.7 8 8)" />
                </svg>
                {f.qibla}
                <span className="sr-only"> ({f.qiblaTitle})</span>
              </dd>
            </div>
          </dl>

          <HoverWordmark />

          <div className="footer-legal">
            <p>
              <Phrases text={f.copyright} at={/(?<=\.)\s+/} />
            </p>
            <p className="footer-location">{f.location}</p>
            <div className="footer-actions">
              <LanguageLink />
              <button type="button" className="footer-up" onClick={backToTop} aria-label={f.backToTop}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M12 19V5M6 11l6-6 6 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
