"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useLang } from "@/lib/i18n";
import { EMBLEM_SRC } from "@/lib/imageConfig";
import { lockPageScroll, unlockPageScroll } from "@/lib/scrollLock";

const SESSION_KEY = "jamana-intro-seen";
const DURATION_MS = 1500;

function shouldSkipIntro() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function subscribeIntro() {
  return () => {};
}

/** Short first-load overlay: emblem + 0–100, then the site. */
export default function Loader() {
  const { t, lang } = useLang();
  const shouldShow = useSyncExternalStore(
    subscribeIntro,
    () => !shouldSkipIntro(),
    () => true,
  );
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const visible = shouldShow && !done;

  useEffect(() => {
    if (!visible) {
      unlockPageScroll();
      return undefined;
    }

    lockPageScroll();

    const started = performance.now();
    let frame = 0;
    let hideTimer = 0;
    let doneTimer = 0;

    const finish = () => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* storage can be blocked */
      }
      setProgress(100);
      setLeaving(true);
      hideTimer = window.setTimeout(() => {
        setDone(true);
        unlockPageScroll();
      }, 520);
    };

    const tick = (now) => {
      const next = Math.min(100, Math.round(((now - started) / DURATION_MS) * 100));
      setProgress(next);
      if (next < 100) {
        frame = window.requestAnimationFrame(tick);
        return;
      }
      finish();
    };

    frame = window.requestAnimationFrame(tick);

    doneTimer = window.setTimeout(finish, DURATION_MS + 900);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(hideTimer);
      window.clearTimeout(doneTimer);
      unlockPageScroll();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className="site-loader"
      data-leaving={leaving}
      role="status"
      aria-live="polite"
      aria-label={`${t.loader.label} ${progress}${lang === "fr" ? "\u00a0" : ""}%`}
    >
      {/* Native img so the mark is visible on the first loader frame. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={EMBLEM_SRC} alt="" className="site-loader-mark" />
      <p className="site-loader-count" aria-hidden="true">
        {String(progress).padStart(2, "0")}
        <span>%</span>
      </p>
    </div>
  );
}
